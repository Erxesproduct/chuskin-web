"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import {
  FUNCTIONAL_CATEGORIES,
  formatMnt,
  getAllProducts,
  getBrands,
  getEffectivePrice,
  getProductsByFunctionalCategory,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const NAV_LINKS = [
  { href: "/", label: "HOME", labelMn: "Нүүр", mega: null },
  { href: "/shop", label: "SHOP", labelMn: "Дэлгүүр", mega: "shop" as const },
  { href: "/chuniq", label: "CHUNIQ", labelMn: "CHUNIQ", mega: null },
  { href: "/brands", label: "BRANDS", labelMn: "Брэндүүд", mega: "brands" as const },
  { href: "/skincare-guide", label: "SKINCARE GUIDE", labelMn: "Арчилгааны хөтөч", mega: null },
  { href: "/journal", label: "JOURNAL", labelMn: "Сэтгүүл", mega: null },
  { href: "/about", label: "ABOUT", labelMn: "Бидний тухай", mega: null },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen, hydrated } = useStore();
  const [activeMega, setActiveMega] = useState<"shop" | "brands" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (activeMega !== null) setActiveMega(null);
    if (mobileOpen) setMobileOpen(false);
    if (searchOpen) setSearchOpen(false);
  }

  const brands = useMemo(() => getBrands(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 4);
    return allProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brandName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.subLine.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allProducts, searchQuery]);

  return (
    <>
      {/* Quiet Top Editorial Announcement Strip */}
      <div className="bg-[#292321] text-[#F6F0E7] border-b border-[#C5A46D]/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[10px] sm:text-[11px] tracking-[0.18em] sm:px-6 lg:px-8">
          <span className="truncate uppercase text-[#DFC79F]">
            Монголын байгалийн онцлог · Японы гоо сайхны технологи
          </span>
          <div className="hidden md:flex items-center gap-5 text-[#F6F0E7]/80">
            <Link href="/delivery" className="hover:text-[#C5A46D] transition-colors">
              BOOKLO хүргэлт · 6,000₮ (24–72 цаг)
            </Link>
            <span className="text-[#C5A46D]/40">|</span>
            <Link href="/orders" className="hover:text-[#C5A46D] transition-colors">
              Захиалга шалгах
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F0E7]/95 backdrop-blur-md border-b border-[#D8BEB3]/80 shadow-[0_8px_30px_-20px_rgba(41,35,33,0.28)]"
            : "bg-[#F6F0E7] border-b border-[#D8BEB3]/60"
        }`}
      >
        <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Цэс нээх"
              className="flex h-10 w-10 items-center justify-center text-[#292321] hover:text-[#542B35]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* CHUNIQ Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center lg:items-start group"
            aria-label="CHUNIQ Нүүр хуудас"
          >
            <span className="font-serif text-2xl sm:text-[28px] font-semibold tracking-[0.26em] text-[#292321] transition-colors group-hover:text-[#542B35]">
              CHUNIQ
            </span>
            <span className="hidden sm:block text-[8.5px] uppercase tracking-[0.34em] text-[#A18D80] -mt-0.5">
              The Art of Skincare
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Үндсэн цэс">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setActiveMega(item.mega)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                      isActive
                        ? "text-[#542B35]"
                        : "text-[#292321]/85 hover:text-[#542B35]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.mega && (
                      <ChevronDown
                        className={`h-3 w-3 text-[#C5A46D] transition-transform duration-200 ${
                          activeMega === item.mega ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D]" />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Хайлт"
              className="flex h-10 w-10 items-center justify-center text-[#292321] transition-colors hover:text-[#542B35]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              href="/account"
              aria-label="Хэрэглэгчийн бүртгэл"
              className="hidden sm:flex h-10 w-10 items-center justify-center text-[#292321] transition-colors hover:text-[#542B35]"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Хүслийн жагсаалт"
              className="relative flex h-10 w-10 items-center justify-center text-[#292321] transition-colors hover:text-[#542B35]"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {hydrated && wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-[#C5A46D] px-1 text-[9px] font-semibold text-[#292321]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Худалдан авалтын сагс"
              className="relative flex h-10 w-10 items-center justify-center text-[#292321] transition-colors hover:text-[#542B35]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {hydrated && cartCount > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-[#542B35] px-1 text-[9px] font-semibold text-[#F6F0E7]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Luxury Desktop Mega-Menu: SHOP */}
        {activeMega === "shop" && (
          <div className="hidden lg:block border-t border-[#C5A46D]/40 bg-[#FAF7F2] shadow-2xl">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-9">
              <div className="col-span-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  Ангиллаар сонгох · Shop by Category
                </p>
                <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
                  {FUNCTIONAL_CATEGORIES.map((cat) => {
                    const count = getProductsByFunctionalCategory(cat.key).length;
                    return (
                      <Link
                        key={cat.key}
                        href={`/shop?category=${cat.key}`}
                        onClick={() => setActiveMega(null)}
                        className="group flex items-baseline justify-between border-b border-[#D8BEB3]/50 pb-2.5 transition-colors hover:border-[#C5A46D]"
                      >
                        <div>
                          <span className="font-serif text-lg text-[#292321] group-hover:text-[#542B35]">
                            {cat.nameEn}
                          </span>
                          <span className="ml-2 text-xs text-[#A18D80]">{cat.nameMn}</span>
                        </div>
                        <span className="text-[11px] text-[#A18D80]">{count}</span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-6 flex items-center gap-6 text-[11px] uppercase tracking-[0.2em]">
                  <Link
                    href="/shop"
                    onClick={() => setActiveMega(null)}
                    className="font-semibold text-[#542B35] hover:text-[#C5A46D]"
                  >
                    Бүх бүтээгдэхүүн үзэх (34) →
                  </Link>
                  <Link
                    href="/shop?sort=bestsellers"
                    onClick={() => setActiveMega(null)}
                    className="text-[#292321]/75 hover:text-[#542B35]"
                  >
                    Бэстселлерүүд
                  </Link>
                  <Link
                    href="/shop?sort=newest"
                    onClick={() => setActiveMega(null)}
                    className="text-[#292321]/75 hover:text-[#542B35]"
                  >
                    Шинэ бүтээгдэхүүн
                  </Link>
                </div>
              </div>

              <div className="col-span-4 border-l border-[#D8BEB3]/60 pl-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  Signature Spotlight
                </p>
                <div className="mt-4 bg-[#292321] p-6 text-[#F6F0E7]">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    CHUNIQ Flagship
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium">
                    Your Daily Skincare Ritual
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F6F0E7]/75">
                    Монгол гүүний эхэсийн онцлог түүхий эд ба Японы үйлдвэрлэлийн нарийн технологи.
                  </p>
                  <Link
                    href="/skincare-guide"
                    onClick={() => setActiveMega(null)}
                    className="mt-5 inline-block border border-[#C5A46D] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#C5A46D] hover:text-[#292321]"
                  >
                    Тохирох арчилгаа олох
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Luxury Desktop Mega-Menu: BRANDS */}
        {activeMega === "brands" && (
          <div className="hidden lg:block border-t border-[#C5A46D]/40 bg-[#FAF7F2] shadow-2xl">
            <div className="mx-auto max-w-7xl px-8 py-9">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  Албан ёсны брэнд цуглуулгууд · Official Houses
                </p>
                <Link
                  href="/brands"
                  onClick={() => setActiveMega(null)}
                  className="text-[11px] uppercase tracking-[0.2em] text-[#542B35] hover:text-[#C5A46D]"
                >
                  Бүх брэнд үзэх →
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-6">
                {brands.map((brand) => (
                  <Link
                    key={brand.key}
                    href={`/shop?brand=${brand.key}`}
                    onClick={() => setActiveMega(null)}
                    className="group border border-[#D8BEB3]/60 bg-[#F6F0E7] p-5 transition-all hover:border-[#C5A46D]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl font-semibold tracking-[0.14em] text-[#292321] group-hover:text-[#542B35]">
                        {brand.name}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#A18D80]">
                        {brand.productCount} бүтээгдэхүүн
                      </span>
                    </div>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#C5A46D]">
                      {brand.tagline}
                    </p>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#292321]/70">
                      {brand.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Instant Search Drawer Bar */}
        {searchOpen && (
          <div className="border-t border-[#C5A46D]/40 bg-[#FAF7F2] shadow-xl">
            <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
              <div className="flex items-center gap-3 border-b border-[#292321]/30 pb-3">
                <Search className="h-4 w-4 text-[#A18D80]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Бүтээгдэхүүн, брэнд, найрлага хайх (жишээ нь: CHUNIQ, Serum, Cream, Mask)..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-[#292321] placeholder:text-[#A18D80] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Хайлт хаах"
                  className="p-1 text-[#A18D80] hover:text-[#292321]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                  {searchQuery.trim()
                    ? `Хайлтын илэрц (${searchResults.length})`
                    : "Онцлох санал болгох"}
                </p>
                {searchResults.length === 0 ? (
                  <p className="mt-4 text-sm text-[#A18D80]">
                    &ldquo;{searchQuery}&rdquo; хайлтаар илэрц олдсонгүй.
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {searchResults.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3.5 border border-[#D8BEB3]/50 bg-[#F6F0E7] p-2.5 transition-colors hover:border-[#C5A46D]"
                      >
                        <div className="h-14 w-14 shrink-0 overflow-hidden bg-[#EFE7DC]">
                          {p.images[0] && (
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#A18D80]">
                            {p.brandName}
                          </p>
                          <p className="truncate font-serif text-base text-[#292321]">
                            {p.name}
                          </p>
                          <p className="text-xs font-semibold text-[#542B35]">
                            {formatMnt(getEffectivePrice(p))}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {searchQuery.trim() && (
                  <div className="mt-4 text-right">
                    <Link
                      href={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => setSearchOpen(false)}
                      className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#542B35] hover:text-[#C5A46D]"
                    >
                      Бүх үр дүнг дэлгүүр дээр харах →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Luxury Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[#292321]/70 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-[86%] max-w-sm flex-col bg-[#F6F0E7] border-r border-[#C5A46D]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D8BEB3]/70 px-6 py-5">
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.24em] text-[#292321]">
                  CHUNIQ
                </p>
                <p className="text-[9px] uppercase tracking-[0.28em] text-[#A18D80]">
                  The Art of Skincare
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Цэс хаах"
                className="flex h-9 w-9 items-center justify-center border border-[#D8BEB3] text-[#292321]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <nav className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between border-b border-[#D8BEB3]/50 py-3.5"
                  >
                    <span className="font-serif text-xl tracking-[0.08em] text-[#292321]">
                      {item.label}
                    </span>
                    <span className="text-xs text-[#A18D80]">{item.labelMn}</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C5A46D]">
                  Ангилал
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FUNCTIONAL_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.key}
                      href={`/shop?category=${cat.key}`}
                      onClick={() => setMobileOpen(false)}
                      className="border border-[#D8BEB3] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#292321]"
                    >
                      {cat.nameMn}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-[#D8BEB3]/70 pt-6 text-xs">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-[#292321] hover:text-[#542B35]"
                >
                  Хэрэглэгчийн бүртгэл
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-[#292321] hover:text-[#542B35]"
                >
                  Захиалга шалгах
                </Link>
                <Link
                  href="/delivery"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-[#292321] hover:text-[#542B35]"
                >
                  Хүргэлт, төлбөр ба түгээмэл асуулт
                </Link>
              </div>
            </div>

            <div className="bg-[#292321] px-6 py-4 text-[11px] text-[#F6F0E7]/80">
              <p className="text-[#C5A46D] uppercase tracking-[0.2em]">Холбоо барих</p>
              <p className="mt-1">Утас: 88055670 · ceo@chuskin.mn</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
