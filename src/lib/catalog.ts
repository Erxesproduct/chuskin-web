import rawCatalog from "@/data/catalog.json";
import type {
  BrandKey,
  BrandRecord,
  CatalogData,
  FunctionalCategoryKey,
  FunctionalCategoryMeta,
  ProductRecord,
  SkinTypeKey,
} from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export const FUNCTIONAL_CATEGORIES: FunctionalCategoryMeta[] = [
  {
    key: "cleansing",
    nameEn: "Cleansing",
    nameMn: "Цэвэрлэгээ",
    descriptionMn: "Арьсны тэнцвэрийг алдагдуулахгүйгээр бохирдлыг зөөлөн арилгах цэвэрлэгч гель, тос, саван.",
    accentLabel: "Step 01",
  },
  {
    key: "serum-essence",
    nameEn: "Serum & Essence",
    nameMn: "Серум & Эссенц",
    descriptionMn: "Гүүний эхэс, коллаген болон идэвхт орцтой төвлөрсөн арчилгааны серум, эссенц, ампул.",
    accentLabel: "Step 02",
  },
  {
    key: "moisturizing",
    nameEn: "Moisturizing",
    nameMn: "Чийгшүүлэлт",
    descriptionMn: "Арьсны чийгшил болон хамгаалах давхаргыг дэмжих чийгшүүлэгч тос, лосьон, ус.",
    accentLabel: "Step 03",
  },
  {
    key: "face-masks",
    nameEn: "Face Masks",
    nameMn: "Нүүрний маск",
    descriptionMn: "Эрчимтэй чийгшүүлж, тайвшруулах хуудас маск болон spa загварчлах маск.",
    accentLabel: "Ritual",
  },
  {
    key: "eye-care",
    nameEn: "Eye Care",
    nameMn: "Зовхины арчилгаа",
    descriptionMn: "Нүдний эргэн тойрны эмзэг арьсанд зориулсан тусгай зовхины маск, арчилгаа.",
    accentLabel: "Delicate",
  },
  {
    key: "sun-protection",
    nameEn: "Sun Protection",
    nameMn: "Нарны хамгаалалт",
    descriptionMn: "Өдөр тутмын хэт ягаан туяаны хамгаалалтад зориулсан хөнгөн бүтэцтэй нарны тос.",
    accentLabel: "Defense",
  },
  {
    key: "special-care",
    nameEn: "Special Care",
    nameMn: "Тусгай арчилгаа",
    descriptionMn: "Арьсыг сэргээх мист болон өнгө жигдлэх BB крем зэрэг нэмэлт арчилгаа.",
    accentLabel: "Finishing",
  },
  {
    key: "skincare-sets",
    nameEn: "Skincare Sets",
    nameMn: "Иж бүрдэл",
    descriptionMn: "Бодит бүтээгдэхүүнүүдээс бүрдүүлсэн өглөө, оройн шаталсан арьс арчилгааны багцууд.",
    accentLabel: "Curated",
  },
];

export interface CuratedSkincareSet {
  id: string;
  nameEn: string;
  nameMn: string;
  subtitleMn: string;
  productIds: number[];
  ritualNoteMn: string;
}

/**
 * Curated bundles composed strictly from verified real products in catalog.json.
 * Prices are always computed dynamically as the exact sum of the real product prices.
 */
export const CURATED_SKINCARE_SETS: CuratedSkincareSet[] = [
  {
    id: "chuniq-signature-ritual",
    nameEn: "CHUNIQ Signature 4-Step Ritual",
    nameMn: "CHUNIQ Өдөр тутмын 4 шатлалт иж бүрдэл",
    subtitleMn: "Цэвэрлэгээ → Серум → Чийгшүүлэгч тос → Тусгай арчилгаа",
    productIds: [982843, 528129, 982864, 528128],
    ritualNoteMn:
      "CHUNIQ Cleansing Gel, Chu Serum, CHUNIQ Moisturizing Cream болон Chu Mist бүтээгдэхүүнүүдийн албан ёсны нийлбэр үнээр.",
  },
  {
    id: "chuniq-intensive-care",
    nameEn: "CHUNIQ Intensive Mask & Serum Duo",
    nameMn: "CHUNIQ Эрчимтэй чийгшүүлэх багц",
    subtitleMn: "CHU Serum 100 + Chu Mask + CHUNIQ Moisturizing Cream",
    productIds: [873139, 773654, 982864],
    ritualNoteMn:
      "Хуурайшилт мэдрэгдсэн үед оройн арчилгаанд шаталсан хэрэглэх гурвалсан сонголт.",
  },
  {
    id: "shangpree-aa-daily",
    nameEn: "SHANGPREE AA Hydration & Defense Set",
    nameMn: "SHANGPREE AA Өдөр тутмын хамгаалалт ба чийгшил",
    subtitleMn: "AA Water Ampoule + AA Moisturizer + AA Sunscreen",
    productIds: [891485, 891506, 891523],
    ritualNoteMn:
      "Өглөөний арчилгааг ампул, чийгшүүлэгч болон нарны хамгаалалтаар бүрэн гүйцээх хослол.",
  },
];

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getEffectivePrice(product: ProductRecord): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function getAllProducts(): ProductRecord[] {
  return catalog.products;
}

export function getProductById(id: number): ProductRecord | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlugOrId(param: string): ProductRecord | undefined {
  const numeric = Number(param);
  if (Number.isInteger(numeric) && numeric > 0) {
    return getProductById(numeric);
  }
  const bySlug = catalog.products.find((p) => p.slug === param);
  if (bySlug) return bySlug;
  const trailingId = Number(param.split("-").pop());
  if (Number.isInteger(trailingId) && trailingId > 0) {
    return getProductById(trailingId);
  }
  return undefined;
}

export function getChuniqCollection(): ProductRecord[] {
  const preferredOrder = [982864, 982843, 528129, 873139, 773654, 528128];
  const chuniq = catalog.products.filter((p) => p.brandKey === "chuniq");
  return [...chuniq].sort((a, b) => {
    const ai = preferredOrder.indexOf(a.id);
    const bi = preferredOrder.indexOf(b.id);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
}

export function getBestsellers(limit = 8): ProductRecord[] {
  return catalog.products
    .filter((p) => p.isBestseller)
    .sort((a, b) => (a.bestsellerRank ?? 999) - (b.bestsellerRank ?? 999))
    .slice(0, limit);
}

export function getNewArrivals(limit = 8): ProductRecord[] {
  return [...catalog.products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function getBrands(): BrandRecord[] {
  return catalog.brands;
}

export function getBrandByKey(key: BrandKey): BrandRecord | undefined {
  return catalog.brands.find((b) => b.key === key);
}

export function getProductsByBrand(key: BrandKey): ProductRecord[] {
  return catalog.products.filter((p) => p.brandKey === key);
}

export function getProductsByFunctionalCategory(cat: FunctionalCategoryKey): ProductRecord[] {
  if (cat === "skincare-sets") {
    const ids = new Set(CURATED_SKINCARE_SETS.flatMap((s) => s.productIds));
    return catalog.products.filter((p) => ids.has(p.id));
  }
  return catalog.products.filter((p) => p.functionalCategory === cat);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  const sameBrandOrCat = catalog.products.filter(
    (p) =>
      p.id !== product.id &&
      (p.brandKey === product.brandKey || p.functionalCategory === product.functionalCategory)
  );
  const scored = sameBrandOrCat.sort((a, b) => {
    const aScore =
      (a.brandKey === product.brandKey ? 2 : 0) +
      (a.functionalCategory === product.functionalCategory ? 1 : 0);
    const bScore =
      (b.brandKey === product.brandKey ? 2 : 0) +
      (b.functionalCategory === product.functionalCategory ? 1 : 0);
    return bScore - aScore;
  });
  return scored.slice(0, limit);
}

export interface FinderQuery {
  skinType: "dry" | "oily" | "combination" | "normal";
  concern: "hydration" | "dryness" | "uneven-tone" | "skin-comfort";
  productType: "cleanser" | "serum" | "cream" | "mask";
}

export interface FinderRecommendation {
  product: ProductRecord;
  matchScore: number;
  reasonsMn: string[];
}

const PRODUCT_TYPE_TO_CAT: Record<FinderQuery["productType"], FunctionalCategoryKey> = {
  cleanser: "cleansing",
  serum: "serum-essence",
  cream: "moisturizing",
  mask: "face-masks",
};

const SKIN_LABEL_MN: Record<FinderQuery["skinType"], string> = {
  dry: "Хуурай арьс",
  oily: "Тослог арьс",
  combination: "Холимог арьс",
  normal: "Хэвийн арьс",
};

const CONCERN_KEYWORDS: Record<
  FinderQuery["concern"],
  { regex: RegExp; labelMn: string; reasonMn: string }
> = {
  hydration: {
    regex: /чийгш|гиалурон|hyaluron|water|moisture|aqua|mist/i,
    labelMn: "Чийгшил",
    reasonMn: "Бүтээгдэхүүний албан ёсны тайлбарт чийгшүүлэх чиглэлтэй найрлага тусгагдсан.",
  },
  dryness: {
    regex: /хуурай|squalane|ceramide|коллаген|collagen|эхэс|placenta|тос/i,
    labelMn: "Хуурайшилт",
    reasonMn: "Хуурайшилтыг багасгах, арьсны хамгаалах давхаргыг дэмжих бүтэцтэй.",
  },
  "uneven-tone": {
    regex: /цайруул|нөсөө|өнгө|витамин|vitamin|арбутин|arbutin|white|гэрэлт/i,
    labelMn: "Өнгө жигдлэх",
    reasonMn: "Арьсны өнгийг сэргээж, жигд харагдуулахад чиглэсэн орц найрлагатай.",
  },
  "skin-comfort": {
    regex: /тайвшруул|calming|зөөлөн|эмзэг|хамгаалах|сорих|намдаах|экзосом/i,
    labelMn: "Арьсны тав тух",
    reasonMn: "Зөөлөн бүтэцтэй бөгөөд арьсыг тайвшруулж, тав тухтай мэдрэмж өгөхөд чиглэнэ.",
  },
};

export function recommendSkincareProducts(query: FinderQuery): FinderRecommendation[] {
  const targetCat = PRODUCT_TYPE_TO_CAT[query.productType];
  const concernMeta = CONCERN_KEYWORDS[query.concern];

  const scored: FinderRecommendation[] = catalog.products.map((product) => {
    let score = 0;
    const reasons: string[] = [];
    const text = `${product.name} ${product.shortDescription} ${product.description}`;

    if (product.functionalCategory === targetCat) {
      score += 50;
      reasons.push("Таны сонгосон бүтээгдэхүүний төрөлд бүрэн тохирч байна.");
    } else if (
      query.productType === "mask" &&
      product.functionalCategory === "eye-care"
    ) {
      score += 32;
      reasons.push("Тусгай маскны ангилалд хамаарах зовхины арчилгаа.");
    } else if (
      query.productType === "serum" &&
      product.functionalCategory === "special-care" &&
      /mist|мист/i.test(product.name)
    ) {
      score += 24;
      reasons.push("Серум болон өдөр тутмын чийгшүүлэлтийг дэмжих нэмэлт мист.");
    }

    if (product.skinTypes.includes(query.skinType as SkinTypeKey)) {
      score += 30;
      reasons.push(
        `Албан ёсны тайлбарт ${SKIN_LABEL_MN[query.skinType].toLowerCase()}анд тохиромжтой гэж дурдсан.`
      );
    } else if (product.skinTypes.length === 0) {
      // Do not assume universal suitability; note transparently
      score += 8;
      if (product.brandKey === "chuniq") {
        reasons.push(
          "CHUNIQ цуглуулгын бүтээгдэхүүн — эмзэг арьстай бол бага хэмжээгээр туршиж хэрэглэхийг зөвлөдөг."
        );
      }
    }

    if (concernMeta.regex.test(text)) {
      score += 22;
      reasons.push(concernMeta.reasonMn);
    }

    if (product.brandKey === "chuniq") {
      score += 8;
    }
    if (product.isBestseller) {
      score += 4;
    }

    if (reasons.length === 0) {
      reasons.push(`${product.brandName} цуглуулгын өдөр тутмын арьс арчилгааны сонголт.`);
    }

    return {
      product,
      matchScore: score,
      reasonsMn: reasons.slice(0, 3),
    };
  });

  return scored
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);
}
