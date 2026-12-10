import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { catalog, getProductsByBrand } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Брэндүүд — CHUNIQ, LUNAS, VIEVIC, SHANGPREE",
  description:
    "CHUNIQ-ийн албан ёсоор танилцуулж буй CHUNIQ, LUNAS, VIEVIC болон SHANGPREE арьс арчилгааны брэндүүд.",
};

export default function BrandsPage() {
  return (
    <div className="bg-[#F6F0E7]">
      <section className="bg-[#292321] py-16 sm:py-22 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Official Brand Portfolio
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium">
            Албан ёсны брэнд цуглуулгууд
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F0E7]/75">
            Япон улсын туршлагатай үйлдвэрлэгчид болон олон улсын шилдэг арьс арчилгааны
            брэндүүдийг нэг дор танилцуулж байна.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl divide-y divide-[#D8BEB3]/70 px-4 sm:px-6 lg:px-8">
        {catalog.brands.map((brand) => {
          const brandProducts = getProductsByBrand(brand.key);
          const subLines = [...new Set(brandProducts.map((p) => p.subLine))];

          return (
            <section key={brand.key} className="py-16 sm:py-20">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-4">
                    {brand.logo && (
                      <div className="flex h-12 items-center border border-[#D8BEB3] bg-[#FAF7F2] px-4">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="max-h-7 w-auto object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                        {brand.tagline}
                      </p>
                      <h2 className="font-serif text-4xl font-medium tracking-[0.06em] text-[#292321]">
                        {brand.name}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#292321]/80">
                    {brand.description}
                  </p>

                  {subLines.length > 1 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {subLines.map((line) => (
                        <span
                          key={line}
                          className="border border-[#D8BEB3] bg-[#FAF7F2] px-3 py-1 text-[11px] text-[#542B35]"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4 lg:text-right">
                  <Link
                    href={`/shop?brand=${brand.key}`}
                    className="inline-flex items-center gap-2 bg-[#542B35] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
                  >
                    {brand.name} бүх бүтээгдэхүүн ({brandProducts.length})
                    <ArrowRight className="h-3.5 w-3.5 text-[#C5A46D]" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
                {brandProducts.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
