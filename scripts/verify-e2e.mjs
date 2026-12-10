import { spawn } from "node:child_process";
import path from "node:path";

const PORT = 3199;
const BASE = `http://127.0.0.1:${PORT}`;

function assert(condition, message) {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/api/orders`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error("Next.js server did not start within timeout");
}

async function run() {
  const nextCli = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextCli, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: "pipe",
  });

  try {
    await waitForServer();
    console.log("✓ Production server booted on", BASE);

    // 1. Verify storefront routes
    const routes = [
      { path: "/", mustInclude: ["SKINCARE,", "MEET CHUNIQ", "INSPIRED BY MONGOLIAN ORIGIN", "88055670"] },
      { path: "/shop", mustInclude: ["CHUNIQ", "SHANGPREE"] },
      { path: "/chuniq", mustInclude: ["CHUNIQ Moisturizing Cream"] },
      { path: "/brands", mustInclude: ["LUNAS", "VIEVIC", "SHANGPREE"] },
      { path: "/skincare-guide", mustInclude: ["YOUR DAILY SKINCARE RITUAL", "FIND YOUR SKINCARE MATCH"] },
      { path: "/journal", mustInclude: ["THE CHUNIQ JOURNAL"] },
      { path: "/journal/how-to-build-a-daily-skincare-routine", mustInclude: ["CHUNIQ"] },
      { path: "/about", mustInclude: ["ceo@chuskin.mn", "Очир төв"] },
      { path: "/delivery", mustInclude: ["BOOKLO", "6,000₮"] },
      { path: "/products/chuniq-moisturizing-cream-30g-982864", mustInclude: ["199,000₮", "Horse Placenta"] },
      { path: "/cart", mustInclude: ["CHUNIQ"] },
      { path: "/wishlist", mustInclude: ["CHUNIQ"] },
      { path: "/checkout", mustInclude: ["CHUNIQ"] },
      { path: "/orders", mustInclude: ["CHUNIQ"] },
      { path: "/account", mustInclude: ["CHUNIQ"] },
    ];

    for (const r of routes) {
      const res = await fetch(`${BASE}${r.path}`);
      assert(res.status === 200, `${r.path} returned ${res.status}`);
      const html = await res.text();
      for (const token of r.mustInclude) {
        assert(html.includes(token), `${r.path} missing expected content: "${token}"`);
      }
    }
    console.log(`✓ Verified ${routes.length}/${routes.length} storefront pages (HTTP 200 + content checks)`);

    // 2. Verify QPay & eBarimt readiness endpoints
    const qpayStatus = await (await fetch(`${BASE}/api/payments/qpay`)).json();
    assert(qpayStatus.provider === "QPay v2", "QPay status endpoint mismatch");

    const regCheck = await (await fetch(`${BASE}/api/ebarimt?register=5123456`)).json();
    assert(regCheck.validFormat === true, "eBarimt 7-digit RD validation failed");
    console.log("✓ Verified QPay v2 & eBarimt PosAPI 3.0 readiness endpoints");

    // 3. E2E Order 1: Individual + BOOKLO Ulaanbaatar Delivery + QPay
    const order1Res = await fetch(`${BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 982864, quantity: 1 }, // CHUNIQ Moisturizing Cream 30g: 199,000
          { productId: 528129, quantity: 1 }, // Chu Serum: 189,000
        ],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Тест Хэрэглэгч",
          phone: "88055670",
          email: "test@chuskin.mn",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "1-р хороо, Очир төв",
        },
      }),
    });
    assert(order1Res.status === 201, `Order 1 returned ${order1Res.status}`);
    const order1Json = await order1Res.json();
    const o1 = order1Json.order;
    assert(o1.subtotalMnt === 388000, `Expected subtotal 388000, got ${o1.subtotalMnt}`);
    assert(o1.deliveryFeeMnt === 6000, `Expected BOOKLO fee 6000, got ${o1.deliveryFeeMnt}`);
    assert(o1.totalMnt === 394000, `Expected total 394000, got ${o1.totalMnt}`);
    assert(o1.deliveryProvider === "BOOKLO", `Expected BOOKLO provider, got ${o1.deliveryProvider}`);
    assert(o1.qpayInvoice && o1.qpayInvoice.deepLinks.length >= 6, "Missing QPay invoice/deep-links");
    assert(o1.ebarimt && o1.ebarimt.type === "individual", "Missing individual eBarimt receipt");
    assert(o1.status === "pending_payment", `Unexpected initial order status: ${o1.status}`);
    console.log(
      `✓ E2E Individual Order verified: ${o1.orderNumber} | Subtotal 388,000₮ + BOOKLO 6,000₮ = 394,000₮ | QPay (${o1.qpayInvoice.mode}) + eBarimt (${o1.ebarimt.mode})`
    );

    // 4. E2E Order 2: Organization (B2B 7-digit RD) + Boutique Pickup (0 MNT)
    const order2Res = await fetch(`${BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 982843, quantity: 2 }], // CHUNIQ Cleansing Gel 140g: 139,000 * 2 = 278,000
        deliveryZone: "boutique_pickup",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Тест Компани ХХК",
        customer: {
          fullName: "Байгууллагын Төлөөлөгч",
          phone: "99112233",
          email: "b2b@chuskin.mn",
        },
      }),
    });
    assert(order2Res.status === 201, `Order 2 returned ${order2Res.status}`);
    const o2 = (await order2Res.json()).order;
    assert(o2.subtotalMnt === 278000, `Expected subtotal 278000, got ${o2.subtotalMnt}`);
    assert(o2.deliveryFeeMnt === 0, `Expected pickup fee 0, got ${o2.deliveryFeeMnt}`);
    assert(o2.totalMnt === 278000, `Expected total 278000, got ${o2.totalMnt}`);
    assert(o2.ebarimt.type === "organization" && o2.ebarimt.companyRegister === "5123456", "B2B eBarimt mismatch");
    console.log(
      `✓ E2E Organization B2B Order verified: ${o2.orderNumber} | Pickup 0₮ | Total 278,000₮ | eBarimt RD 5123456`
    );

    console.log("\nALL E2E CHECKOUT & STOREFRONT VERIFICATIONS PASSED.");
  } finally {
    server.kill();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
