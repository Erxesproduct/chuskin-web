import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sanitize from "sanitize-html";

const API = "https://api.zochil.io/v3/storefront";
const DOMAIN = "chuskin.mn";
const SHOP_ID = 25537;

const clean = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");
const toNum = (v) => {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

function parseArr(v) {
  if (Array.isArray(v)) return v;
  try {
    const parsed = JSON.parse(v || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function stripHtmlPreserveLines(v) {
  return sanitize(
    String(v || "").replace(/<\/(?:p|li|div|h[1-6]|tr)>|<br\s*\/?>/gi, "\n"),
    { allowedTags: [], allowedAttributes: {} }
  )
    .replaceAll("&amp;", "&")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&#8220;", "“")
    .replaceAll("&#8221;", "”")
    .replaceAll("&#8211;", "–")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function safeCdn(v) {
  if (typeof v !== "string") return null;
  try {
    const u = new URL(v.trim());
    return u.origin === "https://cdn.zochil.shop" ? u.href : null;
  } catch {
    return null;
  }
}

async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(25000) });
      if (!res.ok) throw new Error(`${res.status} for ${url}`);
      return res;
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
}

async function fetchJson(url) {
  const res = await fetchWithRetry(url);
  return res.json();
}

async function fetchNextData(pagePath) {
  const html = await (await fetchWithRetry(`https://${DOMAIN}${pagePath}`)).text();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) return null;
  return JSON.parse(match[1]);
}

function slugify(name, id) {
  const ascii = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ascii ? `${ascii}-${id}` : `product-${id}`;
}

function extractSize(name, shortDesc, desc) {
  const source = `${name} ${shortDesc || ""} ${desc.slice(0, 260)}`;
  const packMatch = source.match(/\b(\d+(?:[.,]\d+)?\s*(?:ml|мл|g|gr|гр|г)\s*[*×x]\s*\d+\s*(?:ш|ширхэг|pcs)?)\b/i);
  if (packMatch) return packMatch[1].replace(/\s+/g, "");
  const match = source.match(/\b(\d+(?:[.,]\d+)?\s*(?:ml|мл|g|gr|гр|г|ш|ширхэг|pcs))\b/i);
  return match ? match[1].replace(/\s+/g, "") : null;
}

function detectBrand(record) {
  const rawBrand = clean(record.brand?.name || "");
  const catId = Number(record.category_id);
  const nameUpper = clean(record.name).toUpperCase();

  if (rawBrand.toUpperCase() === "CHUNIQ" || catId === 202750 || nameUpper.startsWith("CHU")) {
    return { key: "chuniq", name: "CHUNIQ" };
  }
  if (
    rawBrand.toUpperCase() === "SHANGPREE" ||
    catId === 330260 ||
    [330261, 330398, 330399, 330403].includes(catId) ||
    /SHANGPREE|^AA |^CC |^FF /.test(nameUpper)
  ) {
    return { key: "shangpree", name: "SHANGPREE" };
  }
  if (
    rawBrand.toUpperCase() === "LUNAS" ||
    catId === 202966 ||
    [330391, 330400, 330393, 330394].includes(catId) ||
    /LUNAS|CACICA|QUETZAL|PLACARE/.test(nameUpper)
  ) {
    return { key: "lunas", name: "LUNAS" };
  }
  if (
    rawBrand.toUpperCase() === "VIEVIC" ||
    catId === 202967 ||
    [330397, 330395, 330396].includes(catId) ||
    /VIEVIC|TOJI|COLLAPURE|KURAHITO/.test(nameUpper)
  ) {
    return { key: "vievie" === "vievie" ? "vievic" : "vievic", name: "VIEVIC" };
  }
  return { key: "chuniq", name: rawBrand || "CHUNIQ" };
}

function detectSubLine(name, brandName) {
  const u = name.toUpperCase();
  if (u.includes("COLLAPURE")) return "Collapure";
  if (u.includes("KURAHITO")) return "Kurahito";
  if (u.includes("TOJI")) return "Toji";
  if (u.includes("CACICA")) return "Cacica";
  if (u.includes("QUETZAL")) return "Quetzal";
  if (u.includes("PLACARE")) return "Placare EQ";
  if (u.startsWith("AA ")) return "AA Program";
  if (u.startsWith("CC ")) return "CC Program";
  if (u.startsWith("FF ")) return "FF Program";
  if (u.includes("SHANGPREE")) return "Shangpree Spa";
  return brandName;
}

function detectFunctionalCategory(name, desc) {
  const lower = `${name} ${desc.slice(0, 140)}`.toLowerCase();
  if (/eye\s*mask|зовхи|нүдний/.test(lower)) return "eye-care";
  if (/sunscreen|spf|нарны\s*тос|нарны\s*хамгаалалт/.test(name.toLowerCase())) return "sun-protection";
  if (/cleansing|цэвэрлэгч|саван|soap|угаагч/.test(name.toLowerCase())) return "cleansing";
  if (/mask|маск/.test(name.toLowerCase())) return "face-masks";
  if (/serum|essence|ampoule|серум|эссенц|ампул/.test(name.toLowerCase())) return "serum-essence";
  if (/cream|moisturiz|lotion|water|тос|чийгшүүлэгч/.test(name.toLowerCase()) && !/bb\s*крем|mist/.test(name.toLowerCase())) {
    return "moisturizing";
  }
  if (/set|багц|иж\s*бүрэн/.test(name.toLowerCase())) return "skincare-sets";
  if (/mist|bb\s*крем|bb\s*cream|мист/.test(name.toLowerCase())) return "special-care";
  return "special-care";
}

function parseStructuredDescription(fullDesc, shortDesc) {
  const text = fullDesc || shortDesc || "";
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const keyIngredients = [];
  const otherIngredients = [];
  const usageLines = [];
  const overviewLines = [];

  let section = "overview";
  for (const line of lines) {
    const low = line.toLowerCase();
    if (/^(онцлох найрлага|гол найрлага|идэвхтэй найрлага|найрлага\s*:|бүтэц найрлага)/i.test(low)) {
      section = "key";
      const rest = line.replace(/^[^:]+:\s*/, "").trim();
      if (rest && rest !== line) keyIngredients.push(rest);
      continue;
    }
    if (/^(бусад найрлага|нэмэлт найрлага)/i.test(low)) {
      section = "other";
      continue;
    }
    if (/^(хэрэглэх заавар|хэрэглэх арга|ашиглах заавар|хэрхэн хэрэглэх)/i.test(low)) {
      section = "usage";
      const rest = line.replace(/^[^:]+:\s*/, "").trim();
      if (rest && rest !== line) usageLines.push(rest);
      continue;
    }

    const cleanedLine = line.replace(/^[·•\-–—*]\s*/, "").trim();
    if (!cleanedLine) continue;

    if (section === "key") keyIngredients.push(cleanedLine);
    else if (section === "other") otherIngredients.push(cleanedLine);
    else if (section === "usage") usageLines.push(cleanedLine);
    else overviewLines.push(cleanedLine);
  }

  // Strictly extract skin types ONLY where explicitly stated in official product text
  const combined = `${shortDesc || ""} ${fullDesc || ""}`.toLowerCase();
  const skinTypes = [];
  if (/хуурай\s*(?:болон|,|\s)*арьс|хуурайшил|хуурай\s*арьс|dry\s*skin/i.test(combined)) {
    skinTypes.push("dry");
  }
  if (/тослог\s*(?:болон|,|\s)*арьс|тослог\s*арьс|oily\s*skin/i.test(combined)) {
    skinTypes.push("oily");
  }
  if (/холимог\s*(?:болон|,|\s)*арьс|холимог\s*арьс|combination\s*skin/i.test(combined)) {
    skinTypes.push("combination");
  }
  if (/хэвийн\s*(?:болон|,|\s)*арьс|хэвийн,?\s*хуурай|normal\s*skin/i.test(combined)) {
    skinTypes.push("normal");
  }
  if (/эмзэг\s*(?:болон|,|\s)*арьс|sensitive\s*skin/i.test(combined)) {
    skinTypes.push("sensitive");
  }

  // Extract explicit skin-type note sentence if present
  const skinTypeNote =
    lines.find((l) => /арьсанд\s*тохиромжтой|эмзэг\s*арьстай|бүх\s*төрлийн\s*арьс/i.test(l)) || null;

  return {
    overview: overviewLines.join("\n\n") || shortDesc || "",
    keyIngredients,
    otherIngredients,
    usageInstructions: usageLines.join("\n") || null,
    skinTypes: [...new Set(skinTypes)],
    skinTypeNote,
  };
}

function mapCategory(cat) {
  return {
    id: Number(cat.id),
    name: clean(cat.name),
    parentId: cat.parent_id ? Number(cat.parent_id) : null,
    image: safeCdn(cat.image || cat.icon) || null,
    isFeatured: Boolean(cat.is_featured),
    children: Array.isArray(cat.children) ? cat.children.map(mapCategory) : [],
  };
}

async function downloadLocalAsset(url, destPath) {
  try {
    const res = await fetchWithRetry(url, 2);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buf);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log("Importing official CHUNIQ (chuskin.mn) catalog...");
  await mkdir("src/data", { recursive: true });
  await mkdir("public/images", { recursive: true });

  const [homeNd, brandsNd, faqNd] = await Promise.all([
    fetchNextData("/"),
    fetchNextData("/brands"),
    fetchNextData("/faq"),
  ]);

  const rawShop = homeNd?.props?.pageProps?.shop || {};
  const rawCategories = homeNd?.props?.pageProps?.categories || [];
  const bestsellerIds = (homeNd?.props?.pageProps?.bestsellerIds || []).map((id) => Number(id));
  const rawBrands = brandsNd?.props?.pageProps?.brandList || [];
  const rawFaqs = faqNd?.props?.pageProps?.items || [];

  // Download official CHUNIQ logo locally
  let localLogo = safeCdn(rawShop.logo) || "/images/chuniq-logo.png";
  if (safeCdn(rawShop.logo)) {
    const ok = await downloadLocalAsset(rawShop.logo, path.join("public", "images", "chuniq-logo.png"));
    if (ok) localLogo = "/images/chuniq-logo.png";
  }

  // Fetch all enabled products
  const first = await fetchJson(`${API}/products/by-shop/${SHOP_ID}?page=1&limit=100`);
  const listings = (first.data || []).filter(
    (row) => row.status === "enabled" && Number(row.shop_id) === SHOP_ID
  );
  console.log(`Found ${listings.length} enabled products. Fetching full detail records...`);

  const details = [];
  for (const row of listings) {
    try {
      const res = await fetchJson(`${API}/products/by-shop-and-id/${SHOP_ID}/${row.id}`);
      details.push(res?.data || row);
    } catch {
      details.push(row);
    }
  }

  // Sort copy by created_at descending to identify genuine newest arrivals
  const newestIds = new Set(
    [...details]
      .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
      .slice(0, 8)
      .map((p) => Number(p.id))
  );

  const products = details.map((record) => {
    const rawImages = [
      ...parseArr(record.images).map((img) => safeCdn(img?.url ?? img)),
      safeCdn(record.image),
    ].filter(Boolean);
    const images = [...new Set(rawImages)];

    const name = clean(record.name);
    const fullDescription = stripHtmlPreserveLines(record.description);
    const shortDescription = stripHtmlPreserveLines(record.short_description);
    const structured = parseStructuredDescription(fullDescription, shortDescription);
    const brand = detectBrand(record);
    const subLine = detectSubLine(name, brand.name);
    const functionalCategory = detectFunctionalCategory(name, `${shortDescription} ${fullDescription}`);
    const price = toNum(record.price) ?? 0;
    const rawSalePrice = toNum(record.sale_price);
    const salePrice = rawSalePrice !== null && rawSalePrice > 0 && rawSalePrice < price ? rawSalePrice : null;

    const categoryId = Number(record.category_id) || 0;
    const categoryIds = [
      ...new Set(
        [categoryId, ...parseArr(record.category_ids)]
          .map(Number)
          .filter((n) => Number.isInteger(n) && n > 0)
      ),
    ];

    const id = Number(record.id);
    const bestsellerRank = bestsellerIds.indexOf(id);

    return {
      id,
      slug: slugify(name, id),
      name,
      sku: clean(record.sku) || `CHU-${id}`,
      brandKey: brand.key,
      brandName: brand.name,
      subLine,
      categoryId,
      categoryIds,
      functionalCategory,
      price,
      salePrice,
      currency: "MNT",
      size: extractSize(name, shortDescription, fullDescription),
      images,
      shortDescription:
        shortDescription ||
        structured.overview.split("\n")[0]?.slice(0, 180) ||
        `${brand.name} — ${name}`,
      description: fullDescription || shortDescription,
      overview: structured.overview,
      keyIngredients: structured.keyIngredients,
      otherIngredients: structured.otherIngredients,
      usageInstructions: structured.usageInstructions,
      skinTypes: structured.skinTypes,
      skinTypeNote: structured.skinTypeNote,
      isFeatured: Boolean(record.featured),
      isBestseller: bestsellerRank !== -1,
      bestsellerRank: bestsellerRank === -1 ? null : bestsellerRank + 1,
      isNewArrival: newestIds.has(id),
      hasDelivery: record.has_delivery !== false,
      createdAt: clean(record.created_at),
      updatedAt: clean(record.updated_at),
    };
  });

  // Sort CHUNIQ signature collection first, then by bestseller rank / newest
  products.sort((a, b) => {
    if (a.brandKey === "chuniq" && b.brandKey !== "chuniq") return -1;
    if (b.brandKey === "chuniq" && a.brandKey !== "chuniq") return 1;
    if (a.bestsellerRank && b.bestsellerRank) return a.bestsellerRank - b.bestsellerRank;
    if (a.bestsellerRank) return -1;
    if (b.bestsellerRank) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const brandDescriptions = {
    chuniq:
      "Монгол гүүний эхэсийн онцлог түүхий эдийг Японы гоо сайхны үйлдвэрлэлийн технологитой хослуулан бүтээсэн CHUNIQ-ийн нэрийн арьс арчилгааны цуглуулга.",
    lunas:
      "Япон улсын туршлагатай LUNAS Cosmetics үйлдвэрлэгчийн Placare EQ, Cacica, Quetzal зэрэг өдөр тутмын арьс арчилгааны цувралууд.",
    vievic:
      "Япон улсын 100 гаруй брэндийн бүтээгдэхүүн хөгжүүлдэг Vievic үйлдвэрлэгчийн Collapure, Kurahito, Toji цувралууд.",
    shangpree:
      "Арьс арчилгааны AA, CC, FF хөтөлбөр болон загварчлах маск, зовхины арчилгааны SHANGPREE цуглуулга.",
  };

  const brandOriginLabels = {
    chuniq: "Mongolian Origin × Japanese Manufacturing",
    lunas: "Japanese Skincare Craftsmanship",
    vievic: "Japanese Formulation Expertise",
    shangpree: "Spa-Inspired Skincare Rituals",
  };

  const brandOrder = ["chuniq", "lunas", "vievic", "shangpree"];
  const brands = brandOrder.map((key) => {
    const matched = rawBrands.find((b) => clean(b.name).toLowerCase() === key);
    const brandProducts = products.filter((p) => p.brandKey === key);
    return {
      id: matched ? Number(matched.id) : 0,
      key,
      name: key.toUpperCase(),
      displayName: matched ? clean(matched.name) : key.toUpperCase(),
      logo: safeCdn(matched?.image || matched?.logo) || null,
      tagline: brandOriginLabels[key],
      description: brandDescriptions[key],
      productCount: brandProducts.length,
      previewImage: brandProducts[0]?.images[0] || safeCdn(matched?.image) || null,
    };
  });

  const faqs = rawFaqs.map((item, idx) => ({
    id: Number(item.id || idx + 1),
    question: clean(item.question),
    answer: stripHtmlPreserveLines(item.answer),
  }));

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: clean(rawShop.name) || "CHUNIQ",
      legalName: "“Чүү Пласента трейд” ХХК",
      taglineMn: "Монголын байгалийн онцлог. Японы гоо сайхны технологи.",
      sloganEn: "Your Skin. Your Signature.",
      logo: localLogo,
      remoteLogo: safeCdn(rawShop.logo),
      favicon: safeCdn(rawShop.favicon),
      description: clean(rawShop.description),
      phone: clean(rawShop.phone) || "88055670",
      email: clean(rawShop.email) || "ceo@chuskin.mn",
      address:
        clean(rawShop.address) ||
        "Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Олимпын гудамж, Очир төв",
      instagramUrl: "https://www.instagram.com/chuskin_mongolia/",
      facebookUrl: clean(rawShop.facebook_url) || "https://www.facebook.com/profile.php?id=100087434843925",
      deliveryPolicy: stripHtmlPreserveLines(rawShop.delivery_rule),
      paymentPolicy: stripHtmlPreserveLines(rawShop.payment_rule),
      termsOfService: stripHtmlPreserveLines(rawShop.terms_of_service),
      deliveryProvider: "BOOKLO",
      deliveryFeeMnt: 6000,
      estimatedDeliveryHours: "24–72 цаг",
      hasQpayReference: Boolean(rawShop.has_qpay),
    },
    categories: rawCategories.map(mapCategory),
    brands,
    bestsellerIds,
    faqs,
    products,
  };

  await writeFile("src/data/catalog.json", JSON.stringify(catalog, null, 2), "utf8");
  console.log(
    `Imported ${products.length} products, ${brands.length} brands, ${catalog.categories.length} root categories, ${faqs.length} FAQs into src/data/catalog.json`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
