import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай · About CHUNIQ",
  description:
    "“Чүү Пласента трейд” ХХК (CHUNIQ) — Монгол гүүний эхэсийн онцлог түүхий эд ба Япон улсын Vievic, LUNAS Cosmetics үйлдвэрлэгчдийн хамтын ажиллагаа.",
};

export default function AboutPage() {
  const { shop } = catalog;

  return (
    <div className="bg-[#F6F0E7]">
      {/* Hero Band */}
      <section className="bg-[#542B35] py-20 sm:py-28 text-[#F6F0E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A46D]">
            About CHUNIQ
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium max-w-3xl leading-[1.06]">
            Монголын байгалийн онцлог. Японы гоо сайхны технологи.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F6F0E7]/85">
            Your Skin. Your Signature. — “Чүү Пласента трейд” ХХК-ийн албан ёсны брэнд танилцуулга.
          </p>
        </div>
      </section>

      {/* Official Company Story */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <div className="border border-[#C5A46D]/50 bg-[#FAF7F2] p-3">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/editorial/mongolian-origin.jpg"
                  alt="Монголын байгалийн гаралтай түүхий эд"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
              “Чүү Пласента трейд” ХХК
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
              Монгол түүхий эд ба Японы үйлдвэрлэлийн гүүр
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#292321]/85">
              {shop.description}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              <div className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
                  Япон түншүүд
                </p>
                <p className="mt-2 font-serif text-xl text-[#292321]">
                  Vievic & LUNAS Cosmetics
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#292321]/75">
                  Япон улсын 100 гаруй брэндийн бүтээгдэхүүн хөгжүүлсэн олон улсын туршлагатай
                  үйлдвэрлэгчидтэй хамтран ажилладаг.
                </p>
              </div>
              <div className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
                  Ил тод зарчим
                </p>
                <p className="mt-2 font-serif text-xl text-[#292321]">
                  Бодит мэдээлэл ба чанар
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#292321]/75">
                  Бүтээгдэхүүн бүрийн найрлага, хэмжээ, хэрэглэх зааврыг албан ёсны эх сурвалжаар
                  хэрэглэгчдэд нээлттэй хүргэнэ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boutique Contact Section */}
      <section className="border-t border-[#D8BEB3]/70 bg-[#FAF7F2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
                Official Contact
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
                Бидэнтэй холбогдох
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#292321]/75">
                Бүтээгдэхүүний мэдээлэл, захиалга болон хамтын ажиллагааны асуудлаар албан ёсны
                сувгуудаар холбогдоно уу.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="border border-[#D8BEB3]/80 bg-[#F6F0E7] p-6">
                <Phone className="h-5 w-5 text-[#542B35]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                  Утасны дугаар
                </p>
                <a
                  href={`tel:${shop.phone}`}
                  className="mt-1 block font-serif text-2xl text-[#292321] hover:text-[#542B35]"
                >
                  {shop.phone}
                </a>
              </div>

              <div className="border border-[#D8BEB3]/80 bg-[#F6F0E7] p-6">
                <Mail className="h-5 w-5 text-[#542B35]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                  Имэйл хаяг
                </p>
                <a
                  href={`mailto:${shop.email}`}
                  className="mt-1 block font-serif text-2xl text-[#292321] hover:text-[#542B35]"
                >
                  {shop.email}
                </a>
              </div>

              <div className="border border-[#D8BEB3]/80 bg-[#F6F0E7] p-6">
                <MapPin className="h-5 w-5 text-[#542B35]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                  Хаяг байршил
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#292321]">
                  Очир төв, Сүхбаатар дүүрэг, 1-р хороо, Улаанбаатар хот.
                </p>
              </div>

              <div className="border border-[#D8BEB3]/80 bg-[#F6F0E7] p-6">
                <Instagram className="h-5 w-5 text-[#542B35]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                  Instagram
                </p>
                <a
                  href="https://www.instagram.com/chuskin_mongolia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-serif text-xl text-[#542B35] hover:text-[#C5A46D]"
                >
                  @chuskin_mongolia →
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-block bg-[#542B35] px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
            >
              CHUNIQ дэлгүүрээр зочлох
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
