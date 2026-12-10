import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, FileText, RefreshCcw, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { DELIVERY_ZONES, ORDER_STATUS_FLOW } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлт, төлбөр ба түгээмэл асуулт",
  description:
    "CHUNIQ BOOKLO хүргэлтийн нөхцөл (6,000₮, 24–72 цаг), QPay ба eBarimt төлбөрийн мэдээлэл, буцаалтын журам ба FAQ.",
};

export default function DeliveryPolicyPage() {
  const { shop, faqs } = catalog;

  return (
    <div className="bg-[#F6F0E7]">
      <section className="bg-[#292321] py-16 sm:py-22 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Client Care & Policies
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium">
            Хүргэлт, төлбөр ба үйлчилгээний нөхцөл
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F0E7]/75">
            Албан ёсны chuskin.mn хуудасны хүргэлтийн журам, BOOKLO түншлэл, төлбөрийн нөхцөл ба
            захиалгын явцын ил тод мэдээлэл.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        {/* Delivery Zones */}
        <section id="delivery">
          <div className="flex items-center gap-3">
            <Truck className="h-5 w-5 text-[#542B35]" />
            <h2 className="font-serif text-3xl font-medium text-[#292321]">
              BOOKLO Хүргэлтийн бүс ба тариф
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#292321]/80 whitespace-pre-line">
            {shop.deliveryPolicy}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.code}
                className="flex flex-col justify-between border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
                    {zone.provider}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#292321]">
                    {zone.nameMn}
                  </h3>
                  <p className="mt-3 text-2xl font-semibold text-[#542B35]">
                    {zone.feeMnt === 0 ? "Үнэгүй (0₮)" : formatMnt(zone.feeMnt)}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#292321]/75">
                    {zone.coverageMn}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#D8BEB3]/60 pt-3.5 text-[11px] text-[#A18D80]">
                  Хугацаа: {zone.estimatedTimeMn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Order Lifecycle */}
        <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 sm:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
            Order Status Flow
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#292321]">
            Захиалгын 6 үе шаттай төлөв
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled").map((st) => (
              <div key={st.code} className="border border-[#D8BEB3]/60 bg-[#F6F0E7] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                  Шат 0{st.stepIndex} · {st.labelEn}
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-[#292321]">{st.labelMn}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#292321]/75">
                  {st.descriptionMn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment & Returns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <section id="payment" className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-7">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-[#542B35]" />
              <h2 className="font-serif text-2xl font-medium text-[#292321]">
                Төлбөр ба eBarimt
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#292321]/80">{shop.paymentPolicy}</p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#292321]/75">
              <li>• QPay QR болон Монголын банкуудын апп-аар төлбөр баталгаажуулах архитектур.</li>
              <li>• eBarimt цахим баримт (Хувь хүн болон Байгууллагын 7 оронтой РД).</li>
              <li>• Захиалга баталгаажсаны дараа та захиалгын дугаараар төлөвөө хянах боломжтой.</li>
            </ul>
          </section>

          <section id="returns" className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-7">
            <div className="flex items-center gap-3">
              <RefreshCcw className="h-5 w-5 text-[#542B35]" />
              <h2 className="font-serif text-2xl font-medium text-[#292321]">
                Буцаалт ба солилцоо
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#292321]/80">
              Гоо сайхны болон арьс арчилгааны бүтээгдэхүүн нь эрүүл ахуйн онцгой шаардлагатай тул
              лац, савлагаа гэмтээгүй, хэрэглээгүй тохиолдолд хүлээн авснаас хойш холбогдож шалгуулна.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#292321]/75">
              Хүргэлтийн явцад эвдрэл гэмтэл гарсан эсвэл буруу бүтээгдэхүүн ирсэн бол 88055670
              дугаар болон ceo@chuskin.mn хаягаар нэн даруй холбогдоно уу.
            </p>
          </section>
        </div>

        {/* Terms of Service */}
        <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-7">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-[#542B35]" />
            <h2 className="font-serif text-2xl font-medium text-[#292321]">
              Үйлчилгээний нөхцөл
            </h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#292321]/80">{shop.termsOfService}</p>
        </section>

        {/* FAQ */}
        <section id="faq">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#292321]">
            Түгээмэл асуултууд
          </h2>
          <div className="mt-6 divide-y divide-[#D8BEB3]/70 border-y border-[#D8BEB3]/70">
            {faqs.map((faq) => (
              <details key={faq.id} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-[#292321] hover:text-[#542B35]">
                  <span>{faq.question}</span>
                  <span className="text-2xl font-light text-[#C5A46D] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#292321]/80 whitespace-pre-line">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/orders"
            className="inline-block border border-[#542B35] bg-[#542B35] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] hover:bg-[#292321] hover:border-[#292321]"
          >
            Захиалгын төлөв хянах
          </Link>
        </div>
      </div>
    </div>
  );
}
