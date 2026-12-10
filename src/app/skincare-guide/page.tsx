import React from "react";
import type { Metadata } from "next";
import { DailyRitualSection } from "@/components/DailyRitualSection";
import { SmartSkincareFinder } from "@/components/SmartSkincareFinder";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Арьс арчилгааны хөтөч · Skincare Guide",
  description:
    "CHUNIQ өдөр тутмын арьс арчилгааны 4 шат, ухаалаг бүтээгдэхүүн санал болгогч болон албан ёсны зөвлөгөө.",
};

export default function SkincareGuidePage() {
  return (
    <div className="bg-[#F6F0E7]">
      <section className="bg-[#542B35] py-16 sm:py-22 text-[#F6F0E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Skincare Guide & Consultation
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium">
            Арьс арчилгааны ухаалаг хөтөч
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F6F0E7]/85">
            Өглөө, оройн арьс арчилгааны дараалал болон өөрийн арьсны төрөл, хэрэгцээнд нийцүүлэн
            бодит бүтээгдэхүүн сонгох интерактив гарын авлага.
          </p>
        </div>
      </section>

      <DailyRitualSection />
      <SmartSkincareFinder />

      {/* Official FAQ Section */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
          Ingredient Knowledge
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
          Түгээмэл асуулт, хариулт
        </h2>
        <div className="mt-8 divide-y divide-[#D8BEB3]/70 border-y border-[#D8BEB3]/70">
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
