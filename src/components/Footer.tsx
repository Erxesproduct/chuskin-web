import React from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { FUNCTIONAL_CATEGORIES, catalog } from "@/lib/catalog";

export function Footer() {
  const { shop, brands } = catalog;

  return (
    <footer className="bg-[#292321] text-[#F6F0E7] border-t border-[#C5A46D]/30">
      {/* Upper Editorial Band */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <Link
                href="/"
                className="font-serif text-3xl font-semibold tracking-[0.28em] text-[#F6F0E7]"
              >
                CHUNIQ
              </Link>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-[#C5A46D]">
                The Art of Skincare · Your Skin. Your Signature.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-[#F6F0E7]/75">
              “Чүү Пласента трейд” ХХК нь Монгол гүүний эхэсийн онцлог түүхий эдийг Япон улсын
              гоо сайхны салбарын туршлагатай үйлдвэрлэгчидтэй (Vievic, LUNAS Cosmetics) хамтран
              хөгжүүлж, албан ёсоор Монголын хэрэглэгчдэд хүргэдэг.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/chuskin_mongolia/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#C5A46D]/50 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#F6F0E7] transition-colors hover:border-[#C5A46D] hover:bg-[#542B35]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#C5A46D]" />
                @chuskin_mongolia
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#DFC79F]">Ангилал</h3>
            <div className="mt-2 h-px w-8 bg-[#C5A46D]/60" />
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6F0E7]/75">
              {FUNCTIONAL_CATEGORIES.map((cat) => (
                <li key={cat.key}>
                  <Link
                    href={`/shop?category=${cat.key}`}
                    className="transition-colors hover:text-[#C5A46D]"
                  >
                    {cat.nameMn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands & Editorial */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#DFC79F]">Брэндүүд</h3>
            <div className="mt-2 h-px w-8 bg-[#C5A46D]/60" />
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6F0E7]/75">
              {brands.map((b) => (
                <li key={b.key}>
                  <Link
                    href={`/shop?brand=${b.key}`}
                    className="uppercase tracking-[0.14em] transition-colors hover:text-[#C5A46D]"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/skincare-guide"
                  className="transition-colors hover:text-[#C5A46D]"
                >
                  Арчилгааны хөтөч
                </Link>
              </li>
              <li>
                <Link href="/journal" className="transition-colors hover:text-[#C5A46D]">
                  The CHUNIQ Journal
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#C5A46D]">
                  CHUNIQ-ийн тухай
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Policies */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#DFC79F]">Үйлчилгээ</h3>
            <div className="mt-2 h-px w-8 bg-[#C5A46D]/60" />
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6F0E7]/75">
              <li>
                <Link href="/delivery" className="transition-colors hover:text-[#C5A46D]">
                  Хүргэлтийн нөхцөл (BOOKLO)
                </Link>
              </li>
              <li>
                <Link href="/delivery#payment" className="transition-colors hover:text-[#C5A46D]">
                  Төлбөрийн мэдээлэл (QPay)
                </Link>
              </li>
              <li>
                <Link href="/delivery#returns" className="transition-colors hover:text-[#C5A46D]">
                  Буцаалт & Солилцоо
                </Link>
              </li>
              <li>
                <Link href="/delivery#faq" className="transition-colors hover:text-[#C5A46D]">
                  Түгээмэл асуулт (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/orders" className="transition-colors hover:text-[#C5A46D]">
                  Захиалгын төлөв хянах
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition-colors hover:text-[#C5A46D]">
                  Миний бүртгэл
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#DFC79F]">Холбоо барих</h3>
            <div className="mt-2 h-px w-8 bg-[#C5A46D]/60" />
            <ul className="mt-4 space-y-3 text-xs text-[#F6F0E7]/75">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
                <a href={`tel:${shop.phone}`} className="hover:text-[#C5A46D]">
                  {shop.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
                <a href={`mailto:${shop.email}`} className="hover:text-[#C5A46D] break-all">
                  {shop.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
                <span className="leading-relaxed">
                  Очир төв, Сүхбаатар дүүрэг, 1-р хороо, Улаанбаатар хот.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Payment Strip */}
        <div className="mt-14 border-t border-[#C5A46D]/20 pt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[11px] text-[#A18D80]">
          <p>
            © {new Date().getFullYear()} CHUNIQ · “Чүү Пласента трейд” ХХК. Бүх эрх хуулиар
            хамгаалагдсан.
          </p>
          <div className="flex flex-wrap items-center gap-3 uppercase tracking-[0.18em] text-[10px] text-[#DFC79F]/80">
            <span className="border border-[#C5A46D]/35 px-2.5 py-1">QPay Ready</span>
            <span className="border border-[#C5A46D]/35 px-2.5 py-1">eBarimt Ready</span>
            <span className="border border-[#C5A46D]/35 px-2.5 py-1">BOOKLO Delivery · 6,000₮</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
