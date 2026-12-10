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
      title: "Монгол гаралтай онцлог түүхий эд",
      description:
        "Монгол гүүний эхэсийн өвөрмөц орц найрлагад тулгуурласан CHUNIQ нэрийн бүтээгдэхүүнүүд.",
    },
    {
      icon: Award,
      title: "Япон үйлдвэрлэлийн хамтын ажиллагаа",
      description:
        "Япон улсын Vievic, LUNAS Cosmetics зэрэг олон улсын туршлагатай үйлдвэрлэгчидтэй хамтран бүтээсэн.",
    },
    {
      icon: BookOpen,
      title: "Ил тод орц ба хэрэглэх заавар",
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
      title: "BOOKLO найдвартай хүргэлт",
      description:
        "Төлбөр баталгаажсанаас хойш бэлэн барааг 24–72 цагт Улаанбаатар болон орон нутгийн унаанд 6,000₮ тарифаар хүргэнэ.",
    },
    {
      icon: Headphones,
      title: "Зөвлөгөө ба төлбөрийн ил тод нөхцөл",
      description:
        "88055670 дугаар болон ceo@chuskin.mn хаягаар шууд холбогдож, QPay болон eBarimt дэмжих захиалга өгнө.",
    },
  ];

  return (
    <div>
      {/* 3. HOMEPAGE HERO SECTION */}
      <HeroSection featuredProducts={heroProducts} />

      {/* 4. FEATURED CHUNIQ COLLECTION */}
      <section className="bg-[#F6F0E7] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C5A46D]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#542B35]">
                    Signature Line
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#292321]">
                  MEET CHUNIQ
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#292321]/75">
                  Арьс арчилгааны өдөр тутмын шинэ хэмнэл.
                </p>
              </div>

              <Link
                href="/chuniq"
                className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#542B35] transition-colors hover:text-[#292321] self-start md:self-auto"
              >
                CHUNIQ цуглуулга үзэх
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </FadeInSection>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {chuniqCollection.map((product) => (
              <ProductCard key={product.id} product={product} variant="editorial" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE INGREDIENT STORY */}
      <section className="relative overflow-hidden bg-[#542B35] py-20 sm:py-28 text-[#F6F0E7]">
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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <SubtleImageReveal className="lg:col-span-6">
              <div className="relative border border-[#C5A46D]/45 p-3 bg-[#3E1E26]/60">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/editorial/mongolian-origin.jpg"
                    alt="Монголын байгалийн үзэсгэлэнт тал нутаг"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-[10px] uppercase tracking-[0.24em] text-[#DFC79F]">
                  <span>Mongolian Highland Origin</span>
                  <span>Japanese Beauty Craft</span>
                </div>
              </div>
            </SubtleImageReveal>

            <FadeInSection className="lg:col-span-6 space-y-6" delay={0.1}>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C5A46D]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#DFC79F]">
                  Heritage & Formulation
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.06] text-[#F6F0E7]">
                INSPIRED BY MONGOLIAN ORIGIN.
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-[#F6F0E7]/90 font-light">
                Монгол гүүний эхэсийн онцлог түүхий эдийг Японы гоо сайхны үйлдвэрлэлийн туршлага,
                технологитой хослуулсан CHUNIQ-ийн өвөрмөц ертөнц.
              </p>

              <p className="text-sm leading-relaxed text-[#F6F0E7]/75">
                “Чүү Пласента трейд” ХХК нь Япон улсын гоо сайхны 100 гаруй брэндийн бүтээгдэхүүнийг
                хөгжүүлдэг Vievic болон LUNAS Cosmetics зэрэг олон улсын туршлагатай үйлдвэрлэгчидтэй
                хамтран захиалан үйлдвэрлүүлж, Монгол Улсад албан ёсоор хүргэдэг.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2 border-t border-[#C5A46D]/30">
                <div className="border border-[#C5A46D]/30 bg-[#3E1E26]/65 p-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    01 · Түүхий эдийн гарал
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#F6F0E7]">Монгол гүүний эхэс</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F6F0E7]/75">
                    Байгалийн цэвэр онцлог орц найрлагад тулгуурласан өдөр тутмын арчилгаа.
                  </p>
                </div>
                <div className="border border-[#C5A46D]/30 bg-[#3E1E26]/65 p-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    02 · Үйлдвэрлэлийн түншлэл
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#F6F0E7]">Японы гоо сайхны технологи</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F6F0E7]/75">
                    Vievic, LUNAS Cosmetics үйлдвэрлэгчдийн чанарын нарийн стандарт ба бүтэц.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 border border-[#C5A46D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#C5A46D] hover:text-[#292321]"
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
      <section className="bg-[#F6F0E7] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
                  Curated Skincare Houses
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                  SHOP BY BRAND
                </h2>
              </div>
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#542B35] hover:text-[#292321] self-start md:self-auto"
              >
                Бүх брэндтэй танилцах
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </FadeInSection>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand) => (
              <Link
                key={brand.key}
                href={`/shop?brand=${brand.key}`}
                className="group flex flex-col justify-between border border-[#D8BEB3]/75 bg-[#FAF7F2] transition-all duration-500 hover:border-[#C5A46D] hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[4/3.4] overflow-hidden bg-[#EFE7DC]">
                    {brand.previewImage && (
                      <img
                        src={brand.previewImage}
                        alt={brand.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292321]/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                      <span className="font-serif text-2xl font-semibold tracking-[0.16em] text-[#F6F0E7]">
                        {brand.name}
                      </span>
                      <span className="bg-[#292321]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#DFC79F]">
                        {brand.productCount}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    {brand.logo && (
                      <div className="mb-4 h-7 flex items-center">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="max-h-7 w-auto object-contain opacity-85"
                        />
                      </div>
                    )}
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                      {brand.tagline}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#292321]/75">
                      {brand.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#D8BEB3]/45 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-[#542B35] group-hover:text-[#292321]">
                  <span>Цуглуулга үзэх</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SHOP BY CATEGORY */}
      <section className="bg-[#FAF7F2] py-20 sm:py-28 border-y border-[#D8BEB3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
                Targeted Skincare Categories
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                SHOP BY CATEGORY
              </h2>
              <p className="mt-3 text-sm text-[#292321]/70">
                Цэвэрлэгээнээс эхлэн тусгай арчилгаа, иж бүрдэл хүртэл арьс арчилгааны ангиллаар
                хялбар шүүн сонгоорой.
              </p>
            </div>
          </FadeInSection>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FUNCTIONAL_CATEGORIES.map((cat) => {
              const catProducts = getProductsByFunctionalCategory(cat.key);
              const thumb = catProducts[0]?.images[0];

              return (
                <Link
                  key={cat.key}
                  href={`/shop?category=${cat.key}`}
                  className="group relative flex flex-col justify-between overflow-hidden border border-[#D8BEB3]/70 bg-[#F6F0E7] p-6 transition-all duration-400 hover:border-[#542B35] hover:bg-[#542B35] hover:text-[#F6F0E7]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C5A46D]">
                        {cat.accentLabel}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#292321] transition-colors group-hover:text-[#F6F0E7]">
                        {cat.nameEn}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#542B35] transition-colors group-hover:text-[#DFC79F]">
                        {cat.nameMn}
                      </p>
                    </div>
                    {thumb && (
                      <div className="h-16 w-16 shrink-0 overflow-hidden border border-[#D8BEB3]/60 bg-[#FAF7F2]">
                        <img
                          src={thumb}
                          alt={cat.nameMn}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#292321]/70 transition-colors group-hover:text-[#F6F0E7]/80">
                    {cat.descriptionMn}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#D8BEB3]/50 pt-3.5 text-[10px] uppercase tracking-[0.22em] text-[#A18D80] group-hover:border-[#C5A46D]/40 group-hover:text-[#DFC79F]">
                    <span>
                      {cat.key === "skincare-sets"
                        ? "3 иж бүрдэл"
                        : `${catProducts.length} бүтээгдэхүүн`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9A. BESTSELLERS */}
      <section className="bg-[#F6F0E7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
                Most Requested
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                BESTSELLERS
              </h2>
            </div>
            <Link
              href="/shop?sort=bestsellers"
              className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#542B35] hover:text-[#292321] self-start sm:self-auto"
            >
              Бүх бэстселлер үзэх
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9B. NEW ARRIVALS */}
      <section className="bg-[#FAF7F2] py-20 sm:py-24 border-t border-[#D8BEB3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#542B35]">
                Latest Additions
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                NEW ARRIVALS
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#542B35] hover:text-[#292321] self-start sm:self-auto"
            >
              Шинэ бүтээгдэхүүнүүд
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. SMART SKINCARE FINDER */}
      <SmartSkincareFinder />

      {/* 11. EDITORIAL / BEAUTY JOURNAL */}
      <section className="bg-[#F6F0E7] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
                Editorial & Knowledge
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#292321]">
                THE CHUNIQ JOURNAL
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-[#292321]/75">
                Японы арьс арчилгааны гүн ухаан, найрлагын тайлбар болон өдөр тутмын дадал
                бүрдүүлэх editorial нийтлэлүүд.
              </p>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 border-b border-[#C5A46D] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#542B35] hover:text-[#292321] self-start sm:self-auto"
            >
              Бүх нийтлэл унших ({JOURNAL_ARTICLES.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredJournal.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group flex flex-col border border-[#D8BEB3]/70 bg-[#FAF7F2] transition-all duration-500 hover:border-[#C5A46D]"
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
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                      <span className="text-[#C5A46D] font-semibold">{article.categoryEn}</span>
                      <span>{article.readTimeMn}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#292321] transition-colors group-hover:text-[#542B35]">
                      {article.titleMn}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#292321]/75">
                      {article.excerptMn}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#D8BEB3]/50 text-[11px] font-medium uppercase tracking-[0.2em] text-[#542B35]">
                    Нийтлэл унших →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER TRUST */}
      <section className="bg-[#FAF7F2] py-20 border-t border-[#D8BEB3]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
              Our Commitment
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#292321]">
              Итгэлцэл ба чанарын ил тод стандарт
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trustPillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border border-[#D8BEB3]/70 bg-[#F6F0E7] p-6 sm:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#C5A46D]/60 bg-[#FAF7F2] text-[#542B35]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-[#292321]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#292321]/75">{description}</p>
              </div>
            ))}
          </div>

          {/* Quiet Payment & Delivery Info Bar */}
          <div className="mt-10 flex flex-col gap-4 border border-[#C5A46D]/45 bg-[#542B35] px-6 py-6 text-[#F6F0E7] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <CreditCard className="h-5 w-5 shrink-0 text-[#C5A46D]" />
              <p className="text-xs sm:text-sm leading-relaxed text-[#F6F0E7]/90">
                <strong className="font-semibold text-[#DFC79F]">Хүргэлт & Төлбөр:</strong>{" "}
                BOOKLO delivery (6,000₮ · 24–72 цаг) · QPay болон eBarimt баримтын системтэй
                уялдах бүтэц.
              </p>
            </div>
            <Link
              href="/delivery"
              className="shrink-0 border border-[#C5A46D] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#C5A46D] hover:text-[#292321]"
            >
              Дэлгэрэнгүй нөхцөл
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
