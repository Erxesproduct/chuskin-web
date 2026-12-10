"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface RitualStep {
  number: string;
  stepEn: string;
  stepMn: string;
  summaryMn: string;
  productIds: number[];
}

const RITUAL_STEPS: RitualStep[] = [
  {
    number: "01",
    stepEn: "CLEANSE",
    stepMn: "Цэвэрлэгээ",
    summaryMn:
      "Арьсыг хэт хуурайшуулахгүйгээр бохирдлыг зөөлөн цэвэрлэж, дараагийн арчилгаанд бэлдэх эхний алхам.",
    productIds: [982843],
  },
  {
    number: "02",
    stepEn: "TREAT",
    stepMn: "Төвлөрсөн серум",
    summaryMn:
      "Гүүний эхэсийн уураг болон гиалуроны хүчлээр баяжуулсан серумыг чийглэг арьсан дээр давхарлан түрхэх шат.",
    productIds: [528129, 873139],
  },
  {
    number: "03",
    stepEn: "MOISTURIZE",
    stepMn: "Чийгшүүлэлт",
    summaryMn:
      "Серумын дараа чийг алдалтыг багасгаж, арьсны хамгаалах давхаргыг дэмжих сүүлийн үндсэн шат.",
    productIds: [982864],
  },
  {
    number: "04",
    stepEn: "SPECIAL CARE",
    stepMn: "Тусгай арчилгаа",
    summaryMn:
      "Цэвэрлэгээний дараа арьсыг сэргээх мист болон долоо хоногийн эрчимтэй арчилгааны хуудас маск.",
    productIds: [773654, 528128],
  },
];

export function DailyRitualSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { addToCart, addMultipleToCart } = useStore();

  const activeStep = RITUAL_STEPS[activeIndex];
  const stepProducts = useMemo(
    () =>
      activeStep.productIds
        .map((id) => getProductById(id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [activeStep]
  );

  const signatureRitualIds = [982843, 528129, 982864, 528128];
  const ritualTotal = signatureRitualIds.reduce((sum, id) => {
    const p = getProductById(id);
    return sum + (p ? getEffectivePrice(p) : 0);
  }, 0);

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-24 lg:py-28 border-y border-[#D8BEB3]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
              Step-by-Step Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#292321]">
              YOUR DAILY SKINCARE RITUAL
            </h2>
            <p className="mt-2.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#292321]/75">
              CHUNIQ-ийн албан ёсны бүтээгдэхүүнүүдийн хэрэглэх дараалал. Арьсны онцлог хүн бүрд
              харилцан адилгүй тул эмзэг арьстай бол бүтээгдэхүүнийг бага хэмжээгээр туршин дасгаж
              хэрэглэхийг зөвлөдөг.
            </p>
          </div>

          <button
            type="button"
            onClick={() => addMultipleToCart(signatureRitualIds)}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#542B35] bg-[#542B35] px-5 sm:px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#292321] hover:border-[#292321] shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D] shrink-0" />
            <span>4 шатны багц · {formatMnt(ritualTotal)}</span>
          </button>
        </div>

        {/* Interactive 4-Step Tabs */}
        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {RITUAL_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group text-left p-3.5 sm:p-6 border transition-all duration-300 ${
                  isActive
                    ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                    : "border-[#D8BEB3]/80 bg-[#F6F0E7] text-[#292321] hover:border-[#C5A46D]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-serif text-xl sm:text-3xl ${
                      isActive ? "text-[#C5A46D]" : "text-[#A18D80]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`h-px w-6 sm:w-8 transition-all ${
                      isActive ? "bg-[#C5A46D]" : "bg-[#D8BEB3] group-hover:bg-[#C5A46D]"
                    }`}
                  />
                </div>
                <p className="mt-2.5 sm:mt-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em]">
                  {step.stepEn}
                </p>
                <p
                  className={`mt-0.5 sm:mt-1 text-[11px] sm:text-xs ${
                    isActive ? "text-[#F6F0E7]/80" : "text-[#A18D80]"
                  }`}
                >
                  {step.stepMn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase */}
        <div className="mt-5 sm:mt-8 border border-[#D8BEB3]/70 bg-[#F6F0E7] p-4 sm:p-10">
          <div className="flex flex-col gap-2.5 border-b border-[#D8BEB3]/60 pb-5 sm:pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#C5A46D]">
                {activeStep.number} — {activeStep.stepEn}
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#292321]">
                {activeStep.stepMn}
              </h3>
            </div>
            <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-[#292321]/75">
              {activeStep.summaryMn}
            </p>
          </div>

          <div
            className={`mt-6 sm:mt-8 grid grid-cols-1 gap-5 sm:gap-8 ${
              stepProducts.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-1"
            }`}
          >
            {stepProducts.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-1 gap-5 sm:grid-cols-12 items-center bg-[#FAF7F2] border border-[#D8BEB3]/60 p-4 sm:p-6"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="sm:col-span-5 aspect-[4/3.6] sm:aspect-square overflow-hidden bg-[#EFE7DC]"
                >
                  {product.images[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  )}
                </Link>

                <div className="sm:col-span-7 flex flex-col justify-between space-y-3.5 sm:space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#A18D80]">
                      <span>{product.brandName}</span>
                      {product.size && <span>{product.size}</span>}
                    </div>
                    <Link href={`/products/${product.slug}`}>
                      <h4 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#292321] hover:text-[#542B35]">
                        {product.name}
                      </h4>
                    </Link>
                    <p className="mt-1.5 text-base font-semibold text-[#542B35]">
                      {formatMnt(getEffectivePrice(product))}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#292321]/75">
                      {product.shortDescription}
                    </p>

                    {product.usageInstructions && (
                      <div className="mt-3.5 border-l-2 border-[#C5A46D] pl-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#542B35]">
                          Албан ёсны хэрэглэх заавар
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#292321]/80 whitespace-pre-line">
                          {product.usageInstructions}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => addToCart(product.id, 1, true)}
                      className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#292321] px-3 sm:px-5 py-3 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#542B35]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D] shrink-0" />
                      <span>Сагсанд</span>
                    </button>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 border border-[#D8BEB3] px-3 sm:px-4 py-3 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#292321] transition-colors hover:border-[#542B35] hover:text-[#542B35]"
                    >
                      <span>Дэлгэрэнгүй</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
