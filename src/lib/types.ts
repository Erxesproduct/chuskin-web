export type BrandKey = "chuniq" | "lunas" | "vievic" | "shangpree";

export type FunctionalCategoryKey =
  | "cleansing"
  | "serum-essence"
  | "moisturizing"
  | "face-masks"
  | "eye-care"
  | "sun-protection"
  | "special-care"
  | "skincare-sets";

export type SkinTypeKey = "dry" | "oily" | "combination" | "normal" | "sensitive";

export interface CategoryNode {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  isFeatured: boolean;
  children: CategoryNode[];
}

export interface BrandRecord {
  id: number;
  key: BrandKey;
  name: string;
  displayName: string;
  logo: string | null;
  tagline: string;
  description: string;
  productCount: number;
  previewImage: string | null;
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  sku: string;
  brandKey: BrandKey;
  brandName: string;
  subLine: string;
  categoryId: number;
  categoryIds: number[];
  functionalCategory: FunctionalCategoryKey;
  price: number;
  salePrice: number | null;
  currency: "MNT";
  size: string | null;
  images: string[];
  shortDescription: string;
  description: string;
  overview: string;
  keyIngredients: string[];
  otherIngredients: string[];
  usageInstructions: string | null;
  skinTypes: SkinTypeKey[];
  skinTypeNote: string | null;
  isFeatured: boolean;
  isBestseller: boolean;
  bestsellerRank: number | null;
  isNewArrival: boolean;
  hasDelivery: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface ShopProfile {
  name: string;
  legalName: string;
  taglineMn: string;
  sloganEn: string;
  logo: string;
  remoteLogo: string | null;
  favicon: string | null;
  description: string;
  phone: string;
  email: string;
  address: string;
  instagramUrl: string;
  facebookUrl: string;
  deliveryPolicy: string;
  paymentPolicy: string;
  termsOfService: string;
  deliveryProvider: string;
  deliveryFeeMnt: number;
  estimatedDeliveryHours: string;
  hasQpayReference: boolean;
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: ShopProfile;
  categories: CategoryNode[];
  brands: BrandRecord[];
  bestsellerIds: number[];
  faqs: FaqItem[];
  products: ProductRecord[];
}

export interface FunctionalCategoryMeta {
  key: FunctionalCategoryKey;
  nameEn: string;
  nameMn: string;
  descriptionMn: string;
  accentLabel: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "preparing"
  | "handed_to_booklo"
  | "in_transit"
  | "delivered"
  | "cancelled";

export type DeliveryZoneCode =
  | "ub_standard"
  | "countryside_cargo"
  | "boutique_pickup";

export type EbarimtType = "individual" | "organization";

export type PaymentMethodCode = "qpay" | "bank_transfer";

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  addressLine: string;
  notes?: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl?: string | null;
  deepLinks: Array<{
    name: string;
    description: string;
    link: string;
  }>;
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface StoredOrder {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatusCode;
  statusHistory: Array<{
    status: OrderStatusCode;
    timestamp: string;
    note: string;
  }>;
  items: Array<{
    productId: number;
    name: string;
    brandName: string;
    image: string | null;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryFeeMnt: number;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  paymentStatus: "unpaid" | "paid";
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
  customer: CustomerProfile;
  deliveryProvider: string;
  estimatedDelivery: string;
}
