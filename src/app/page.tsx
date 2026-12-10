import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CreditCard,
  Headphones,
  Leaf,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { DailyRitualSection } from "@/components/DailyRitualSection";
import { HeroSection } from "@/components/HeroSection";
import { FadeInSection, SubtleImageReveal } from "@/components/MotionPrimitives";
import { ProductCard } from "@/components/ProductCard";
import { SmartSkincareFinder } from "@/components/SmartSkincareFinder";
import {
  FUNCTIONAL_CATEGORIES,
  getBestsellers,
  getBrands,
  getChuniqCollection,
  getNewArrivals,
  getProductsByFunctionalCategory,
} from "@/lib/catalog";
import { JOURNAL_ARTICLES } from "@/lib/journal";

export default function HomePage() {
  const chuniqCollection = getChuniqCollection();
  const brands = getBrands();
  const bestsellers = getBestsellers(8);
  const newArrivals = getNewArrivals(4);
  const featuredJournal = JOURNAL_ARTICLES.slice(0, 3);

  const heroProducts = [
    chuniqCollection.find((p) => p.id === 982864),
    chuniqCollection.find((p) => p.id === 528129),
    chuniqCollection.find((p) => p.id === 982843),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const trustPillars = [
    {
      icon: Leaf,
      title: "Монгол гаралтай түүхий эд",
      description:
        "Монгол гүүний эхэсийн өвөрмөц орц найрлагад тулгуурласан CHUNIQ нэрийн бүтээгдэхүүнүүд.",
    },
    {
      icon: Award,
      title: "Япон технологийн түншлэл",
      description:
        "Япон улсын Vievic, LUNAS Cosmetics зэрэг олон улсын туршлагатай үйлдвэрлэгчидтэй хамтран бүтээсэн.",
    },
    {
      icon: BookOpen,
      title: "Ил тод орц ба заавар",
      description:
        "Бүтээгдэхүүн бүрийн гол найрлага, хэрэглэх заавар болон албан ёсны мэдээллийг тодорхой танилцуулна.",
    },
    {
      icon: ShieldCheck,
      title: "Албан ёсны дистрибьютор",
      description:
        "“Чүү Пласента трейд” ХХК-ийн албан ёсны импорт, баталгаатай гарал үүсэл бүхий брэндүүд.",
    },
    {
      icon: Truck,
      title: "BOOKLO хүргэлт",
      description:
        "Төлбөр баталгаажсанаас хойш бэлэн барааг 24–72 цагт Улаанбаатар болон орон нутгийн унаанд 6,000₮ тарифаар хүргэнэ.",
    },
    {
      icon: Headphones,
      title: "Шууд холбоо ба төлбөр",
      description:
        "88055670 дугаар болон ceo@chuskin.mn хаягаар шууд холбогдож, QPay болон eBarimt дэмжих захиалга өгнө.",
    },
  ];

  return (
    <div>
      {/* 3. HOMEPAGE HERO SECTION */}
      <HeroSection featuredProducts={heroProducts} />

      {/* 4. FEATURED CHUNIQ COLLECTION */}
      <section className="bg-[#F6F0E7] py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 sm:w-8 bg-[#C5A46D]" />
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#542B35]">
                    Signature Line
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#292321]">
                  MEET CHUNIQ
                </h2>
                <p className="mt-2 text-xs sm:text-base text-[#292321]/75">
                  Арьс арчилгааны өдөр тутмын шинэ хэмнэл.
                </p>
              </div>

              <Link
                href="/chuniq"
                className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#542B35] transition-colors hover:text-[#292321] self-start md:self-auto"
              >
                CHUNIQ цуглуулга үзэх
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </FadeInSection>

          <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
            {chuniqCollection.map((product) => (
              <ProductCard key={product.id} product={product} variant="editorial" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE INGREDIENT STORY */}
      <section className="relative overflow-hidden bg-[#542B35] py-14 sm:py-24 lg:py-28 text-[#F6F0E7]">
        {/* Subtle Laboratory Geometric Linework */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-10"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="170" stroke="#C5A46D" strokeWidth="0.75" />
          <circle cx="200" cy="200" r="118" stroke="#C5A46D" strokeWidth="0.75" strokeDasharray="4 6" />
          <polygon points="200,52 328,126 328,274 200,348 72,274 72,126" stroke="#DFC79F" strokeWidth="0.75" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="#C5A46D" strokeWidth="0.5" />
          <line x1="20" y1="200" x2="380" y2="200" stroke="#C5A46D" strokeWidth="0.5" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
            <SubtleImageReveal className="lg:col-span-6">
              <div className="relative border border-[#C5A46D]/45 p-2 sm:p-3 bg-[#3E1E26]/60">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/editorial/mongolian-origin.jpg"
                    alt="Монголын байгалийн үзэсгэлэнт тал нутаг"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#DFC79F]">
                  <span>Mongolian Origin</span>
                  <span>Japanese Craft</span>
                </div>
              </div>
            </SubtleImageReveal>

            <FadeInSection className="lg:col-span-6 space-y-5 sm:space-y-6" delay={0.1}>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 sm:w-10 bg-[#C5A46D]" />
                <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#DFC79F]">
                  Heritage & Formulation
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.06] text-[#F6F0E7]">
                INSPIRED BY MONGOLIAN ORIGIN.
              </h2>

              <p className="text-sm sm:text-lg leading-relaxed text-[#F6F0E7]/90 font-light">
                Монгол гүүний эхэсийн онцлог түүхий эдийг Японы гоо сайхны үйлдвэрлэлийн туршлага,
                технологитой хослуулсан CHUNIQ-ийн өвөрмөц ертөнц.
              </p>

              <p className="text-xs sm:text-sm leading-relaxed text-[#F6F0E7]/75">
                “Чүү Пласента трейд” ХХК нь Япон улсын гоо сайхны 100 гаруй брэндийн бүтээгдэхүүнийг
                хөгжүүлдэг Vievic болон LUNAS Cosmetics зэрэг олон улсын туршлагатай үйлдвэрлэгчидтэй
                хамтран захиалан үйлдвэрлүүлж, Монгол Улсад албан ёсоор хүргэдэг.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 border-t border-[#C5A46D]/30">
                <div className="border border-[#C5A46D]/30 bg-[#3E1E26]/65 p-4 sm:p-5">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    01 · Түүхий эд
                  </p>
                  <p className="mt-1.5 font-serif text-lg sm:text-xl text-[#F6F0E7]">
                    Монгол гүүний эхэс
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#F6F0E7]/75">
                    Байгалийн цэвэр онцлог орц найрлагад тулгуурласан.
                  </p>
                </div>
                <div className="border border-[#C5A46D]/30 bg-[#3E1E26]/65 p-4 sm:p-5">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    02 · Түншлэл
                  </p>
                  <p className="mt-1.5 font-serif text-lg sm:text-xl text-[#F6F0E7]">
                    Япон технологи
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#F6F0E7]/75">
                    Vievic, LUNAS Cosmetics-ийн нарийн стандарт.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 border border-[#C5A46D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#C5A46D] hover:text-[#292321]"
                >
                  Брэндийн түүх унших
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 6. SKINCARE ROUTINE EXPERIENCE */}
      <DailyRitualSection />

      {/* 7. SHOP BY BRAND */}
      <section className="bg-[#F6F0E7] py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  Curated Skincare Houses
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                  SHOP BY BRAND
                </h2>
              </div>
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#542B35] hover:text-[#292321] self-start md:self-auto"
              >
                Бүх брэндтэй танилцах
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </FadeInSection>

          <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {brands.map((brand) => (
              <Link
                key={brand.key}
                href={`/shop?brand=${brand.key}`}
                className="group flex flex-col justify-between border border-[#D8BEB3]/75 bg-[#FAF7F2] transition-all duration-500 hover:border-[#C5A46D] hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[4/3.5] overflow-hidden bg-[#EFE7DC]">
                    {brand.previewImage && (
                      <img
                        src={brand.previewImage}
                        alt={brand.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292321]/78 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3.5 sm:left-4 sm:right-4 flex items-end justify-between gap-1">
                      <span className="font-serif text-lg sm:text-2xl font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-[#F6F0E7]">
                        {brand.name}
                      </span>
                      <span className="bg-[#292321]/85 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#DFC79F]">
                        {brand.productCount}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-6">
                    {brand.logo && (
                      <div className="hidden sm:flex mb-4 h-7 items-center">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="max-h-7 w-auto object-contain opacity-85"
                        />
                      </div>
                    )}
                    <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#C5A46D] line-clamp-1">
                      {brand.tagline}
                    </p>
                    <p className="mt-1.5 sm:mt-2.5 line-clamp-2 sm:line-clamp-none text-[11px] sm:text-xs leading-relaxed text-[#292321]/75">
                      {brand.description}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 pb-3.5 pt-2.5 sm:px-6 sm:pb-6 sm:pt-3 border-t border-[#D8BEB3]/45 flex items-center justify-between text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#542B35] group-hover:text-[#292321]">
                  <span>Цуглуулга</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SHOP BY CATEGORY */}
      <section className="bg-[#FAF7F2] py-14 sm:py-24 lg:py-28 border-y border-[#D8BEB3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                Targeted Skincare Categories
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                SHOP BY CATEGORY
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#292321]/70">
                Цэвэрлэгээнээс эхлэн тусгай арчилгаа, иж бүрдэл хүртэл ангиллаар хялбар шүүн
                сонгоорой.
              </p>
            </div>
          </FadeInSection>

          <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FUNCTIONAL_CATEGORIES.map((cat) => {
              const catProducts = getProductsByFunctionalCategory(cat.key);
              const thumb = catProducts[0]?.images[0];

              return (
                <Link
                  key={cat.key}
                  href={`/shop?category=${cat.key}`}
                  className="group relative flex flex-col justify-between overflow-hidden border border-[#D8BEB3]/70 bg-[#F6F0E7] p-3.5 sm:p-6 transition-all duration-400 hover:border-[#542B35] hover:bg-[#542B35] hover:text-[#F6F0E7]"
                >
                  <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4">
                    <div className="min-w-0">
                      <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                        {cat.accentLabel}
                      </span>
                      <h3 className="mt-1 sm:mt-2 font-serif text-lg sm:text-2xl font-medium leading-tight text-[#292321] transition-colors group-hover:text-[#F6F0E7]">
                        {cat.nameEn}
                      </h3>
                      <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#542B35] transition-colors group-hover:text-[#DFC79F]">
                        {cat.nameMn}
                      </p>
                    </div>
                    {thumb && (
                      <div className="h-12 w-12 sm:h-16 sm:w-16 shrink-0 overflow-hidden border border-[#D8BEB3]/60 bg-[#FAF7F2]">
                        <img
                          src={thumb}
                          alt={cat.nameMn}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    )}
                  </div>

                  <p className="hidden sm:block mt-4 text-xs leading-relaxed text-[#292321]/70 transition-colors group-hover:text-[#F6F0E7]/80">
                    {cat.descriptionMn}
                  </p>

                  <div className="mt-3 sm:mt-5 flex items-center justify-between border-t border-[#D8BEB3]/50 pt-2.5 sm:pt-3.5 text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#A18D80] group-hover:border-[#C5A46D]/40 group-hover:text-[#DFC79F]">
                    <span>
                      {cat.key === "skincare-sets"
                        ? "3 иж бүрдэл"
                        : `${catProducts.length} бүтээгдэхүүн`}
                    </span>
                    <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9A. BESTSELLERS */}
      <section className="bg-[#F6F0E7] py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                Most Requested
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                BESTSELLERS
              </h2>
            </div>
            <Link
              href="/shop?sort=bestsellers"
              className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#542B35] hover:text-[#292321] self-start sm:self-auto"
            >
              Бүх бэстселлер
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9B. NEW ARRIVALS */}
      <section className="bg-[#FAF7F2] py-14 sm:py-24 border-t border-[#D8BEB3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#542B35]">
                Latest Additions
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                NEW ARRIVALS
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#542B35] hover:text-[#292321] self-start sm:self-auto"
            >
              Шинэ бүтээгдэхүүнүүд
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. SMART SKINCARE FINDER */}
      <SmartSkincareFinder />

      {/* 11. EDITORIAL / BEAUTY JOURNAL */}
      <section className="bg-[#F6F0E7] py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                Editorial & Knowledge
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                THE CHUNIQ JOURNAL
              </h2>
              <p className="mt-2 max-w-xl text-xs sm:text-sm text-[#292321]/75">
                Японы арьс арчилгааны гүн ухаан, найрлагын тайлбар болон өдөр тутмын дадал
                бүрдүүлэх editorial нийтлэлүүд.
              </p>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#542B35] hover:text-[#292321] self-start sm:self-auto"
            >
              Бүх нийтлэл ({JOURNAL_ARTICLES.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Smooth Horizontal Swipe Carousel on Mobile -> 3-Col Editorial Grid on Desktop */}
          <div className="mt-8 sm:mt-12 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-8">
            {featuredJournal.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group snap-start shrink-0 w-[82vw] max-w-[330px] md:w-auto md:max-w-none flex flex-col border border-[#D8BEB3]/70 bg-[#FAF7F2] transition-all duration-500 hover:border-[#C5A46D]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE7DC]">
                  <img
                    src={article.coverImage}
                    alt={article.titleMn}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#A18D80]">
                      <span className="text-[#C5A46D] font-semibold">{article.categoryEn}</span>
                      <span>{article.readTimeMn}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-medium leading-snug text-[#292321] transition-colors group-hover:text-[#542B35]">
                      {article.titleMn}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#292321]/75">
                      {article.excerptMn}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#D8BEB3]/50 text-[11px] font-medium uppercase tracking-[0.2em] text-[#542B35]">
                    Нийтлэл унших →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER TRUST */}
      <section className="bg-[#FAF7F2] py-14 sm:py-20 border-t border-[#D8BEB3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
              Our Commitment
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
              Итгэлцэл ба чанарын ил тод стандарт
            </h2>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {trustPillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border border-[#D8BEB3]/70 bg-[#F6F0E7] p-4 sm:p-7"
              >
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center border border-[#C5A46D]/60 bg-[#FAF7F2] text-[#542B35]">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-3.5 sm:mt-5 font-serif text-base sm:text-xl font-medium leading-snug text-[#292321]">
                  {title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs leading-relaxed text-[#292321]/75">
                  {description}
                </p>
              </div>
            ))}
          </div>

          {/* Quiet Payment & Delivery Info Bar */}
          <div className="mt-8 sm:mt-10 flex flex-col gap-4 border border-[#C5A46D]/45 bg-[#542B35] px-5 py-5 sm:px-6 sm:py-6 text-[#F6F0E7] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start sm:items-center gap-3">
              <CreditCard className="mt-0.5 sm:mt-0 h-5 w-5 shrink-0 text-[#C5A46D]" />
              <p className="text-xs sm:text-sm leading-relaxed text-[#F6F0E7]/90">
                <strong className="font-semibold text-[#DFC79F]">Хүргэлт & Төлбөр:</strong>{" "}
                BOOKLO delivery (6,000₮ · 24–72 цаг) · QPay болон eBarimt баримтын системтэй
                уялдах бүтэц.
              </p>
            </div>
            <Link
              href="/delivery"
              className="shrink-0 border border-[#C5A46D] px-5 py-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#C5A46D] hover:text-[#292321]"
            >
              Дэлгэрэнгүй нөхцөл
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
