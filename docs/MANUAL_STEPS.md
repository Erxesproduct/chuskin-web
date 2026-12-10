# Manual Steps — erxes 3.0 Administrative Configuration

This storefront (`chuskin-web`) is architected to connect directly to **erxes 3.0**, **QPay v2**, **eBarimt PosAPI 3.0**, and **BOOKLO** via environment variables (zero hard-coded credentials). Because administrative merchant onboarding and secret provisioning must be completed in the actual erxes admin environment, the following manual steps remain after deployment:

---

## [1.2] QPay Payment Integration

- **erxes Admin Path:** `Settings → Payments → QPay`
- **Action Required:**
  1. Register or link **“Чүү Пласента трейд” ХХК (CHUNIQ)** QPay v2 merchant credentials (`username`, `password`, `invoice_code`).
     - Live `chuskin.mn` reference metadata confirms QPay merchant reference `Z_CHUSKIN_MGL` / invoice template `Z_CHUSKIN_MGL_INVOICE`. Obtain dedicated erxes merchant credentials from QPay if migrating away from Zochil's shared merchant template.
  2. Set the QPay callback webhook URL to `https://<your-domain>/api/payments/qpay/callback` (or your erxes `payment_api` webhook URL).
  3. Add the following environment variables in **Vercel Project → Settings → Environment Variables** (never commit secrets to Git):
     - `QPAY_BASE_URL` (`https://merchant.qpay.mn/v2`)
     - `QPAY_USERNAME`
     - `QPAY_PASSWORD`
     - `QPAY_INVOICE_CODE`
     - `QPAY_CALLBACK_URL`
     - `QPAY_WEBHOOK_SECRET`
     - `ERXES_API_URL`, `ERXES_APP_TOKEN`, `ERXES_CLIENT_PORTAL_ID`

---

## [1.3] eBarimt (PosAPI 3.0) Integration

- **erxes Admin Path:** `Settings → Integrations → eBarimt (PosAPI)` (and `Settings → Mongolian Tax / PosAPI` when `mongolian_api` plugin is enabled)
- **Action Required:**
  1. Connect **“Чүү Пласента трейд” ХХК** PosAPI 3.0 endpoint, Merchant TIN / Company Register, Branch Number, and District Code (Сүхбаатар дүүрэг, 1-р хороо).
  2. Enable both **Individual (Хувь хүн)** and **Organization / B2B (Байгууллага — РД баталгаажуулалт)** receipt issuance modes.
  3. Verify VAT / GS1 product classification codes for imported skincare cosmetics across all 34 catalog SKUs.
  4. Add the following environment variables in **Vercel Project → Settings → Environment Variables**:
     - `EBARIMT_POSAPI_URL`
     - `EBARIMT_MERCHANT_TIN`
     - `EBARIMT_BRANCH_NO`
     - `EBARIMT_DISTRICT_CODE`

---

## [1.4] Delivery Zones, BOOKLO Sync & Order Statuses

- Storefront delivery rules (verified against `chuskin.mn`: **BOOKLO delivery**, flat **6,000₮** across Ulaanbaatar zones, **6,000₮** countryside intercity cargo drop-off, **24–72 hours** estimated delivery after payment confirmation, plus **Очир төв** boutique pickup) and the 7-stage order lifecycle are implemented in [`src/lib/order-config.ts`](../src/lib/order-config.ts).
- **erxes Admin Path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- **Action Required:**
  1. Mirror the 3 delivery options (`ub_standard` 6,000₮, `countryside_cargo` 6,000₮, `boutique_pickup` 0₮) and 7 order lifecycle statuses in erxes e-Commerce settings.
  2. Configure BOOKLO API credentials (`BOOKLO_API_URL`, `BOOKLO_API_KEY`, `BOOKLO_SENDER_ID`) in Vercel / erxes automation if automatic dispatch creation on `payment_verified` is desired.
  3. Confirm current delivery fee (6,000₮) and 24–72h SLA with CHUNIQ operations before final DNS cutover.

---

## [1.5] Live Production Test Order (QPay + eBarimt)

- End-to-end storefront checkout, delivery calculation, QPay invoice architecture, eBarimt receipt architecture, order confirmation, and order status tracking have been verified programmatically via `npm run verify:e2e`.
- **Final Live Verification:** Once `[1.2]` and `[1.3]` are configured in erxes 3.0, place a real test order (e.g. 100₮–1,000₮ test SKU or refundable live item), settle via QPay mobile banking app, verify callback transitions the order to `payment_verified`, confirm live PosAPI 3.0 eBarimt QR + lottery number issuance, and verify order creation in erxes Admin (`Sales → Orders`).
