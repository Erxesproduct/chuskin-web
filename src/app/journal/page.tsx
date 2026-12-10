import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/journal";

export const metadata: Metadata = {
  title: "The CHUNIQ Journal · Гоо сайхны сэтгүүл",
  description:
    "Өдөр тутмын арьс арчилгаа, найрлагын тайлбар, Японы гоо сайхны гүн ухаан болон чийгшлийн гарын авлага.",
};

export default function JournalPage() {
  const [lead, ...rest] = JOURNAL_ARTICLES;

  return (
    <div className="bg-[#F6F0E7]">
      <section className="bg-[#292321] py-16 sm:py-22 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Beauty Editorial & Ritual Notes
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium">
            THE CHUNIQ JOURNAL
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F0E7]/75">
            Арьс арчилгааны дараалал, гол орц найрлага, Японы арьс арчилгааны гүн ухаан ба
            бүтээгдэхүүн сонгох практик гарын авлагууд.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Featured Editorial Lead */}
        {lead && (
          <Link
            href={`/journal/${lead.slug}`}
            className="group grid grid-cols-1 gap-8 border border-[#D8BEB3]/80 bg-[#FAF7F2] lg:grid-cols-12 overflow-hidden transition-colors hover:border-[#C5A46D]"
          >
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#EFE7DC]">
              <img
                src={lead.coverImage}
                alt={lead.titleMn}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  Featured Story · {lead.categoryEn}
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-snug text-[#292321] group-hover:text-[#542B35]">
                  {lead.titleMn}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#292321]/75">
                  {lead.excerptMn}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-[#D8BEB3]/60 pt-5 text-xs">
                <span className="text-[#A18D80]">
                  {lead.publishedDate} · {lead.readTimeMn}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.2em] text-[#542B35]">
                  Унших <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Remaining Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group flex flex-col border border-[#D8BEB3]/75 bg-[#FAF7F2] transition-colors hover:border-[#C5A46D]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE7DC]">
                <img
                  src={article.coverImage}
                  alt={article.titleMn}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#A18D80]">
                    <span className="font-semibold text-[#C5A46D]">{article.categoryEn}</span>
                    <span>{article.readTimeMn}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#292321] group-hover:text-[#542B35]">
                    {article.titleMn}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#292321]/75">
                    {article.excerptMn}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#D8BEB3]/50 pt-4 text-[11px] uppercase tracking-[0.18em] text-[#542B35]">
                  <span>Нийтлэл унших</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
