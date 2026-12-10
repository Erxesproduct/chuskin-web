"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  CreditCard,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { FUNCTIONAL_CATEGORIES, formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord, SkinTypeKey } from "@/lib/types";

const SKIN_TYPE_LABELS: Record<SkinTypeKey, string> = {
  dry: "Хуурай арьс",
  oily: "Тослог арьс",
  combination: "Холимог арьс",
  normal: "Хэвийн арьс",
  sensitive: "Эмзэг арьс (туршиж дасгах)",
};

interface ProductDetailClientProps {
  product: ProductRecord;
  relatedProducts: ProductRecord[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"ingredients" | "usage" | "shipping">(
    "ingredients"
  );

  const wishlisted = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const catMeta = FUNCTIONAL_CATEGORIES.find((c) => c.key === product.functionalCategory);
  const mainImage = product.images[selectedImage] || product.images[0];

  return (
    <div className="bg-[#F6F0E7] pb-24 lg:pb-0">
      {/* Breadcrumb */}
      <div className="border-b border-[#D8BEB3]/60 bg-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 sm:gap-2 px-4 py-3 text-[11px] text-[#A18D80] sm:px-6 lg:px-8 overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link href="/" className="hover:text-[#542B35]">
            Нүүр
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link href="/shop" className="hover:text-[#542B35]">
            Дэлгүүр
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link href={`/shop?brand=${product.brandKey}`} className="hover:text-[#542B35]">
            {product.brandName}
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="text-[#292321] font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-7 sm:gap-12 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            <div className="group relative -mx-4 sm:mx-0 aspect-square overflow-hidden border-y sm:border border-[#D8BEB3]/70 bg-[#FAF7F2]">
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out sm:group-hover:scale-108"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#A18D80]">
                  {product.brandName}
                </div>
              )}

              <div className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex flex-col gap-1.5">
                {product.isBestseller && (
                  <span className="bg-[#292321]/92 px-2.5 py-1 text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#F6F0E7]">
                    Bestseller
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="bg-[#542B35]/95 px-2.5 py-1 text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#F6F0E7]">
                    New Arrival
                  </span>
                )}
              </div>

              {product.images.length > 1 && (
                <span className="pointer-events-none absolute bottom-3 right-3 bg-[#292321]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#F6F0E7]">
                  {selectedImage + 1} / {product.images.length}
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-5 sm:gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`h-16 w-16 sm:h-auto sm:w-auto shrink-0 aspect-square overflow-hidden border transition-all ${
                      idx === selectedImage
                        ? "border-[#542B35] ring-1 ring-[#542B35]"
                        : "border-[#D8BEB3]/70 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} зураг ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Information */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em]">
                <Link
                  href={`/shop?brand=${product.brandKey}`}
                  className="font-semibold text-[#542B35] hover:text-[#C5A46D]"
                >
                  {product.brandName}
                </Link>
                {product.subLine && product.subLine !== product.brandName && (
                  <>
                    <span className="text-[#C5A46D]">·</span>
                    <span className="text-[#A18D80]">{product.subLine}</span>
                  </>
                )}
                {catMeta && (
                  <>
                    <span className="text-[#C5A46D]">·</span>
                    <Link
                      href={`/shop?category=${catMeta.key}`}
                      className="text-[#A18D80] hover:text-[#542B35]"
                    >
                      {catMeta.nameMn}
                    </Link>
                  </>
                )}
              </div>

              <h1 className="mt-2.5 sm:mt-3 font-serif text-3xl sm:text-5xl font-medium leading-[1.08] text-[#292321]">
                {product.name}
              </h1>

              {/* Price & Size */}
              <div className="mt-4 sm:mt-5 flex flex-wrap items-baseline gap-3 sm:gap-4 border-b border-[#D8BEB3]/70 pb-5 sm:pb-6">
                <span className="text-2xl sm:text-3xl font-semibold text-[#542B35]">
                  {formatMnt(effectivePrice)}
                </span>
                {hasDiscount && (
                  <span className="text-base text-[#A18D80] line-through">
                    {formatMnt(product.price)}
                  </span>
                )}
                {product.size && (
                  <span className="ml-auto border border-[#C5A46D]/60 bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#292321]">
                    Хэмжээ: {product.size}
                  </span>
                )}
              </div>

              {/* Official Description */}
              <div className="mt-5 sm:mt-6 space-y-3 text-sm leading-relaxed text-[#292321]/85">
                <p>{product.shortDescription}</p>
                {product.overview &&
                  product.overview !== product.shortDescription && (
                    <p className="text-xs sm:text-sm text-[#292321]/75 whitespace-pre-line">
                      {product.overview}
                    </p>
                  )}
              </div>

              {/* Official Skin Type Guidance (only where stated) */}
              {(product.skinTypes.length > 0 || product.skinTypeNote) && (
                <div className="mt-5 sm:mt-6 border border-[#D8BEB3]/75 bg-[#FAF7F2] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#542B35]">
                    Албан ёсны арьсны төрлийн тэмдэглэл
                  </p>
                  {product.skinTypes.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.skinTypes.map((st) => (
                        <span
                          key={st}
                          className="border border-[#C5A46D]/60 bg-[#F6F0E7] px-2.5 py-1 text-xs text-[#292321]"
                        >
                          {SKIN_TYPE_LABELS[st]}
                        </span>
                      ))}
                    </div>
                  )}
                  {product.skinTypeNote && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#292321]/75">
                      {product.skinTypeNote}
                    </p>
                  )}
                </div>
              )}

              {/* Quantity & Purchase Controls */}
              <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-between border border-[#D8BEB3] bg-[#FAF7F2] w-32 sm:w-36 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Тоо ширхэг багасгах"
                      className="px-3.5 py-3.5 text-[#292321] hover:text-[#542B35]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="Тоо ширхэг нэмэх"
                      className="px-3.5 py-3.5 text-[#292321] hover:text-[#542B35]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Хүслийн жагсаалтад хадгалах"
                    className={`flex sm:hidden h-12 flex-1 items-center justify-center gap-2 border text-xs uppercase tracking-[0.16em] transition-colors ${
                      wishlisted
                        ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                        : "border-[#D8BEB3] bg-[#FAF7F2] text-[#292321]"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                    {wishlisted ? "Хадгалсан" : "Хадгалах"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity, true)}
                  className="flex flex-1 items-center justify-center gap-2.5 bg-[#542B35] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#C5A46D]" />
                  Сагсанд нэмэх · {formatMnt(effectivePrice * quantity)}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Хүслийн жагсаалтад хадгалах"
                  className={`hidden sm:flex h-13 w-13 items-center justify-center border transition-colors ${
                    wishlisted
                      ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                      : "border-[#D8BEB3] bg-[#FAF7F2] text-[#292321] hover:border-[#542B35]"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* Delivery & Payment Highlights */}
              <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#D8BEB3]/60 pt-5 sm:grid-cols-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
                  <div>
                    <p className="font-semibold text-[#292321]">BOOKLO хүргэлт</p>
                    <p className="text-[#A18D80]">6,000₮ · 24–72 цаг</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
                  <div>
                    <p className="font-semibold text-[#292321]">QPay & eBarimt</p>
                    <p className="text-[#A18D80]">Хувь хүн ба байгууллага</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
                  <div>
                    <p className="font-semibold text-[#292321]">Албан ёсны импорт</p>
                    <p className="text-[#A18D80]">Чүү Пласента трейд ХХК</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Ingredients, Usage & Details Section */}
      <section className="border-y border-[#D8BEB3]/70 bg-[#FAF7F2] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1 sm:gap-2 border-b border-[#D8BEB3]/70 -mx-4 px-4 sm:mx-0 sm:px-0">
            {[
              { key: "ingredients" as const, label: "Найрлага ба бүтэц" },
              { key: "usage" as const, label: "Хэрэглэх заавар" },
              { key: "shipping" as const, label: "Хүргэлт ба төлбөр" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 whitespace-nowrap px-4 sm:px-6 py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "border-[#542B35] text-[#542B35]"
                    : "border-transparent text-[#A18D80] hover:text-[#292321]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-7 sm:mt-8">
            {activeTab === "ingredients" && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#292321]">
                    Онцлох найрлага
                  </h2>
                  <div className="mt-2 h-px w-10 bg-[#C5A46D]" />
                  {product.keyIngredients.length > 0 ? (
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#292321]/85">
                      {product.keyIngredients.map((item) => (
                        <li key={item} className="border-l-2 border-[#C5A46D] pl-4">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 text-sm leading-relaxed text-[#292321]/80 whitespace-pre-line">
                      {product.description || product.shortDescription}
                    </p>
                  )}
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#292321]">
                    Бусад найрлага ба мэдээлэл
                  </h2>
                  <div className="mt-2 h-px w-10 bg-[#C5A46D]" />
                  {product.otherIngredients.length > 0 ? (
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#292321]/80">
                      {product.otherIngredients.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#542B35]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-5 space-y-2 text-sm text-[#292321]/75">
                      <p>
                        <strong>Брэнд:</strong> {product.brandName} ({product.subLine})
                      </p>
                      <p>
                        <strong>Код (SKU):</strong> {product.sku}
                      </p>
                      {product.size && (
                        <p>
                          <strong>Хэмжээ:</strong> {product.size}
                        </p>
                      )}
                      <p className="pt-2 text-xs text-[#A18D80]">
                        Найрлагын бүрэн жагсаалтыг бүтээгдэхүүний албан ёсны савлагаан дээрх
                        шошгоос шалгаж хэрэглэнэ үү.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "usage" && (
              <div className="max-w-3xl space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#292321]">
                  Албан ёсны хэрэглэх заавар
                </h2>
                <div className="h-px w-10 bg-[#C5A46D]" />
                {product.usageInstructions ? (
                  <p className="text-sm leading-relaxed text-[#292321]/85 whitespace-pre-line">
                    {product.usageInstructions}
                  </p>
                ) : (
                  <p className="text-sm leading-relaxed text-[#292321]/80">
                    Өглөө болон оройн арьс арчилгааны дарааллын дагуу цэвэр арьсан дээр тохирох
                    хэмжээгээр зөөлөн түрхэж хэрэглэнэ. Дэлгэрэнгүй зааврыг бүтээгдэхүүний савлагаан
                    дээрх албан ёсны шошгоос харна уу.
                  </p>
                )}
                <p className="border-l-2 border-[#542B35] pl-4 text-xs leading-relaxed text-[#A18D80]">
                  Анхааруулга: Арьсны онцлог хүн бүрд харилцан адилгүй тул шинэ бүтээгдэхүүн
                  хэрэглэхдээ бага хэсэгт туршиж, арьсандаа дасган хэрэглэхийг зөвлөдөг.
                </p>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 text-sm leading-relaxed text-[#292321]/80">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#292321]">
                    BOOKLO Хүргэлтийн нөхцөл
                  </h3>
                  <ul className="mt-3 space-y-2">
                    <li>• Албан ёсны BOOKLO delivery хүргэлтийн компаниар хүргэнэ.</li>
                    <li>• Төлбөр гүйцэтгэгдсэн өдрөөс хойш бэлэн барааг 24–72 цагт хүргэнэ.</li>
                    <li>• Улаанбаатар хот бүс хамаарахгүй: 6,000₮.</li>
                    <li>• Орон нутгийн унаанд тавьж өгөх хүргэлт: 6,000₮.</li>
                    <li>• Очир төвөөс өөрийн биеэр авах: 0₮.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#292321]">
                    Төлбөр ба баталгаажуулалт
                  </h3>
                  <p className="mt-3">
                    Захиалгын төлбөр зааврын дагуу бүрэн төлөгдсөнөөр захиалга баталгаажиж
                    хүргэлтэд шилжинэ. QPay болон eBarimt (хувь хүн / байгууллага) баримтын
                    бүтэцтэй.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                Complete Your Ritual
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
                Хослуулан хэрэглэх бүтээгдэхүүнүүд
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden sm:inline-block border-b border-[#C5A46D] pb-1 text-xs uppercase tracking-[0.2em] text-[#542B35]"
            >
              Бүх бүтээгдэхүүн →
            </Link>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Bottom Purchase Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#C5A46D]/60 bg-[#FAF7F2]/96 backdrop-blur-md px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden shadow-[0_-10px_28px_-14px_rgba(41,35,33,0.3)]">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.16em] text-[#A18D80]">
              {product.brandName}
            </p>
            <p className="text-base font-semibold text-[#542B35]">
              {formatMnt(effectivePrice * quantity)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, quantity, true)}
            className="flex flex-1 items-center justify-center gap-2 bg-[#542B35] py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6F0E7] active:bg-[#292321]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D]" />
            Сагсанд нэмэх
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хүслийн жагсаалт"
            className={`flex h-11 w-11 shrink-0 items-center justify-center border ${
              wishlisted
                ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                : "border-[#D8BEB3] bg-[#F6F0E7] text-[#292321]"
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
