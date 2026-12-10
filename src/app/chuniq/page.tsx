import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { DailyRitualSection } from "@/components/DailyRitualSection";
import { ProductCard } from "@/components/ProductCard";
import { catalog, getChuniqCollection } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "CHUNIQ Цуглуулга",
  description:
    "Монгол гүүний эхэсийн онцлог найрлагыг Японы гоо сайхны технологитой хослуулсан CHUNIQ нэрийн бүтээгдэхүүнүүд.",
};

export default function ChuniqBrandPage() {
  const chuniqProducts = getChuniqCollection();

  return (
    <div className="bg-[#F6F0E7]">
      {/* Burgundy Editorial Banner */}
      <section className="relative overflow-hidden bg-[#542B35] py-20 sm:py-28 text-[#F6F0E7]">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <img
            src="/images/editorial/hero-atelier.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A46D]">
            Flagship House Collection
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium">
            CHUNIQ — THE ART OF SKINCARE
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6F0E7]/85">
            Монголын байгалийн онцлог. Японы гоо сайхны технологи. Монгол гүүний эхэсийн уурагт
            суурилсан CHUNIQ-ийн 6 үндсэн бүтээгдэхүүнийг бүрэн эхээр нь танилцуулж байна.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/skincare-guide"
              className="bg-[#C5A46D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#292321] hover:bg-[#DFC79F]"
            >
              Өдөр тутмын дараалал үзэх
            </Link>
            <Link
              href="/about"
              className="border border-[#C5A46D]/60 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] hover:bg-[#3E1E26]"
            >
              Үйлдвэрлэлийн түүх
            </Link>
          </div>
        </div>
      </section>

      {/* All 6 CHUNIQ Signature Products */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
              6 Signature Formulations
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#292321]">
              MEET CHUNIQ
            </h2>
          </div>
          <p className="text-xs text-[#A18D80]">Албан ёсны chuskin.mn үнэ ба зураг</p>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
          {chuniqProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="editorial" />
          ))}
        </div>
      </section>

      <DailyRitualSection />

      {/* Official Ingredient FAQs */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
            Official Brand Information
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
            Найрлага ба бүтээгдэхүүний түгээмэл асуултууд
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#D8BEB3]/70 border-y border-[#D8BEB3]/70">
          {catalog.faqs.map((faq) => (
            <details key={faq.id} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-[#292321] hover:text-[#542B35]">
                <span>{faq.question}</span>
                <span className="text-2xl font-light text-[#C5A46D] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-[#292321]/80 whitespace-pre-line">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
