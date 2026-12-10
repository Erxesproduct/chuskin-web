"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import {
  formatMnt,
  getEffectivePrice,
  recommendSkincareProducts,
  type FinderQuery,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const SKIN_TYPES: Array<{ key: FinderQuery["skinType"]; en: string; mn: string }> = [
  { key: "dry", en: "Dry", mn: "Хуурай" },
  { key: "oily", en: "Oily", mn: "Тослог" },
  { key: "combination", en: "Combination", mn: "Холимог" },
  { key: "normal", en: "Normal", mn: "Хэвийн" },
];

const CONCERNS: Array<{ key: FinderQuery["concern"]; en: string; mn: string }> = [
  { key: "hydration", en: "Hydration", mn: "Чийгшил дэмжих" },
  { key: "dryness", en: "Dryness", mn: "Хуурайшилт багасгах" },
  { key: "uneven-tone", en: "Uneven Tone", mn: "Өнгө жигдлэх" },
  { key: "skin-comfort", en: "Skin Comfort", mn: "Арьсны тав тух" },
];

const PRODUCT_TYPES: Array<{ key: FinderQuery["productType"]; en: string; mn: string }> = [
  { key: "cleanser", en: "Cleanser", mn: "Цэвэрлэгч" },
  { key: "serum", en: "Serum", mn: "Серум / Эссенц" },
  { key: "cream", en: "Cream", mn: "Чийгшүүлэгч тос" },
  { key: "mask", en: "Mask", mn: "Нүүрний маск" },
];

export function SmartSkincareFinder() {
  const [query, setQuery] = useState<FinderQuery>({
    skinType: "dry",
    concern: "hydration",
    productType: "serum",
  });
  const { addToCart } = useStore();

  const recommendations = useMemo(() => recommendSkincareProducts(query), [query]);

  return (
    <section className="bg-[#292321] py-14 sm:py-24 lg:py-28 text-[#F6F0E7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Interactive Selector */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Skincare Consultation
              </div>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-5xl font-medium leading-[1.08] text-[#F6F0E7]">
                FIND YOUR SKINCARE MATCH.
              </h2>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#F6F0E7]/75">
                Өөрийн арьсны төрөл, анхаарч буй чиглэл болон хайж буй бүтээгдэхүүнээ сонгоод
                CHUNIQ-ийн бодит каталогоос тохирох санал болголтыг аваарай.
              </p>
            </div>

            {/* Step 1: Skin Type */}
            <div>
              <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC79F]">
                01. Арьсны төрөл · Skin Type
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-2.5">
                {SKIN_TYPES.map((item) => {
                  const active = query.skinType === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setQuery((q) => ({ ...q, skinType: item.key }))}
                      className={`flex items-center justify-between gap-2 border px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all ${
                        active
                          ? "border-[#C5A46D] bg-[#542B35] text-[#F6F0E7]"
                          : "border-[#C5A46D]/25 bg-[#3B3330]/50 text-[#F6F0E7]/80 hover:border-[#C5A46D]/60"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium">{item.mn}</span>
                        <span className="text-[9.5px] uppercase tracking-[0.14em] text-[#DFC79F]/75">
                          {item.en}
                        </span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Main Concern */}
            <div>
              <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC79F]">
                02. Гол хэрэгцээ · Main Concern
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-2.5">
                {CONCERNS.map((item) => {
                  const active = query.concern === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setQuery((q) => ({ ...q, concern: item.key }))}
                      className={`flex items-center justify-between gap-2 border px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all ${
                        active
                          ? "border-[#C5A46D] bg-[#542B35] text-[#F6F0E7]"
                          : "border-[#C5A46D]/25 bg-[#3B3330]/50 text-[#F6F0E7]/80 hover:border-[#C5A46D]/60"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium">{item.mn}</span>
                        <span className="text-[9.5px] uppercase tracking-[0.14em] text-[#DFC79F]/75">
                          {item.en}
                        </span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Preferred Product Type */}
            <div>
              <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC79F]">
                03. Бүтээгдэхүүний төрөл · Product Type
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-2.5">
                {PRODUCT_TYPES.map((item) => {
                  const active = query.productType === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setQuery((q) => ({ ...q, productType: item.key }))}
                      className={`flex items-center justify-between gap-2 border px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all ${
                        active
                          ? "border-[#C5A46D] bg-[#542B35] text-[#F6F0E7]"
                          : "border-[#C5A46D]/25 bg-[#3B3330]/50 text-[#F6F0E7]/80 hover:border-[#C5A46D]/60"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium">{item.mn}</span>
                        <span className="text-[9.5px] uppercase tracking-[0.14em] text-[#DFC79F]/75">
                          {item.en}
                        </span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="border-l border-[#C5A46D]/50 pl-3 text-[11px] leading-relaxed text-[#A18D80]">
              Тайлбар: Энэхүү хэрэгсэл нь зөвхөн худалдан авалтын санал болголт бөгөөд эмнэлгийн
              оношилгоо, зөвлөгөө биш юм.
            </p>
          </div>

          {/* Right Live Catalog Matches */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2 border-b border-[#C5A46D]/25 pb-3.5">
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#DFC79F]">
                Танд санал болгох ({recommendations.length})
              </p>
              <Link
                href="/shop"
                className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C5A46D] hover:text-[#F6F0E7] shrink-0"
              >
                Бүх каталог →
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {recommendations.map(({ product, reasonsMn }) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between border border-[#C5A46D]/25 bg-[#3B3330]/45 p-4 sm:p-5 transition-colors hover:border-[#C5A46D]"
                >
                  <div>
                    <div className="flex gap-3.5">
                      <Link
                        href={`/products/${product.slug}`}
                        className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden bg-[#F6F0E7]"
                      >
                        {product.images[0] && (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                          {product.brandName}
                        </p>
                        <Link href={`/products/${product.slug}`}>
                          <h3 className="mt-1 font-serif text-lg sm:text-xl font-medium leading-snug text-[#F6F0E7] hover:text-[#DFC79F] line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="mt-1.5 text-sm font-semibold text-[#DFC79F]">
                          {formatMnt(getEffectivePrice(product))}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[#C5A46D]/20 pt-3 text-[11.5px] sm:text-xs leading-relaxed text-[#F6F0E7]/80">
                      {reasonsMn.map((reason) => (
                        <li key={reason} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C5A46D]" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product.id, 1, true)}
                      className="flex flex-1 items-center justify-center gap-1.5 bg-[#C5A46D] py-2.5 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#292321] transition-colors hover:bg-[#DFC79F]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                      Сагсанд нэмэх
                    </button>
                    <Link
                      href={`/products/${product.slug}`}
                      className="border border-[#C5A46D]/40 px-3.5 py-2.5 text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F6F0E7] transition-colors hover:border-[#C5A46D]"
                    >
                      Үзэх
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
