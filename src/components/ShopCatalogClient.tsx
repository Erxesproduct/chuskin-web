"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import {
  CURATED_SKINCARE_SETS,
  FUNCTIONAL_CATEGORIES,
  formatMnt,
  getAllProducts,
  getBrands,
  getEffectivePrice,
  getProductById,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { BrandKey, FunctionalCategoryKey } from "@/lib/types";

interface ShopCatalogClientProps {
  initialBrand?: string;
  initialCategory?: string;
  initialSort?: string;
  initialQuery?: string;
}

type SortKey = "featured" | "bestsellers" | "newest" | "price_asc" | "price_desc";

export function ShopCatalogClient({
  initialBrand = "",
  initialCategory = "",
  initialSort = "featured",
  initialQuery = "",
}: ShopCatalogClientProps) {
  const allProducts = useMemo(() => getAllProducts(), []);
  const brands = useMemo(() => getBrands(), []);
  const { addMultipleToCart } = useStore();

  const [query, setQuery] = useState(initialQuery);
  const [selectedBrand, setSelectedBrand] = useState<BrandKey | "all">(
    (["chuniq", "lunas", "vievic", "shangpree"].includes(initialBrand)
      ? initialBrand
      : "all") as BrandKey | "all"
  );
  const [selectedCategory, setSelectedCategory] = useState<FunctionalCategoryKey | "all">(
    (FUNCTIONAL_CATEGORIES.some((c) => c.key === initialCategory)
      ? initialCategory
      : "all") as FunctionalCategoryKey | "all"
  );
  const [maxPrice, setMaxPrice] = useState<number>(220000);
  const [sortBy, setSortBy] = useState<SortKey>(
    (["featured", "bestsellers", "newest", "price_asc", "price_desc"].includes(initialSort)
      ? initialSort
      : "featured") as SortKey
  );
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = allProducts.filter((product) => {
      if (selectedBrand !== "all" && product.brandKey !== selectedBrand) return false;
      if (selectedCategory !== "all" && selectedCategory !== "skincare-sets") {
        if (product.functionalCategory !== selectedCategory) return false;
      }
      if (selectedCategory === "skincare-sets") {
        const setProductIds = new Set(CURATED_SKINCARE_SETS.flatMap((s) => s.productIds));
        if (!setProductIds.has(product.id)) return false;
      }
      if (getEffectivePrice(product) > maxPrice) return false;
      if (q) {
        const haystack = `${product.name} ${product.brandName} ${product.subLine} ${product.shortDescription} ${product.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    list = [...list];
    switch (sortBy) {
      case "bestsellers":
        list.sort(
          (a, b) => (a.bestsellerRank ?? 999) - (b.bestsellerRank ?? 999)
        );
        break;
      case "newest":
        list.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "price_asc":
        list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
        break;
      case "price_desc":
        list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
        break;
      default:
        break;
    }

    return list;
  }, [allProducts, maxPrice, query, selectedBrand, selectedCategory, sortBy]);

  const hasActiveFilters =
    selectedBrand !== "all" ||
    selectedCategory !== "all" ||
    maxPrice < 220000 ||
    query.trim().length > 0;

  const resetFilters = () => {
    setQuery("");
    setSelectedBrand("all");
    setSelectedCategory("all");
    setMaxPrice(220000);
    setSortBy("featured");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Top Toolbar */}
      <div className="flex flex-col gap-4 border-b border-[#D8BEB3]/70 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A18D80]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Бүтээгдэхүүн, брэнд эсвэл найрлага хайх..."
            className="w-full border border-[#D8BEB3] bg-[#FAF7F2] py-3 pl-10 pr-4 text-sm text-[#292321] placeholder:text-[#A18D80] focus:border-[#542B35] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 border border-[#D8BEB3] bg-[#FAF7F2] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#292321] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#542B35]" />
            Шүүлтүүр
          </button>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="catalog-sort"
              className="text-[11px] uppercase tracking-[0.18em] text-[#A18D80]"
            >
              Эрэмбэ:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="border border-[#D8BEB3] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#292321] focus:border-[#542B35] focus:outline-none"
            >
              <option value="featured">Онцлох дараалал</option>
              <option value="bestsellers">Хамгийн их эрэлттэй</option>
              <option value="newest">Шинэ нэмэгдсэн</option>
              <option value="price_asc">Үнэ: Багаас их рүү</option>
              <option value="price_desc">Үнэ: Ихээс бага руу</option>
            </select>
          </div>

          <span className="text-xs text-[#A18D80]">
            Нийт <strong className="text-[#292321]">{filteredProducts.length}</strong> бүтээгдэхүүн
          </span>
        </div>
      </div>

      {/* Curated Skincare Sets Highlight when Skincare Sets is active */}
      {selectedCategory === "skincare-sets" && (
        <div className="mt-10 border border-[#C5A46D]/60 bg-[#FAF7F2] p-6 sm:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
            Curated Routine Combinations · Official Catalog Sum
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#292321]">
            Шаталсан арьс арчилгааны иж бүрдлүүд
          </h2>
          <p className="mt-2 text-xs text-[#292321]/70">
            Дараах иж бүрдлүүд нь албан ёсны каталогийн бодит бүтээгдэхүүнүүдийн яг нийлбэр үнээр
            тооцоологдоно.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CURATED_SKINCARE_SETS.map((set) => {
              const items = set.productIds
                .map((id) => getProductById(id))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));
              const total = items.reduce((s, p) => s + getEffectivePrice(p), 0);

              return (
                <div
                  key={set.id}
                  className="flex flex-col justify-between border border-[#D8BEB3]/75 bg-[#F6F0E7] p-5"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                      {items.length} бүтээгдэхүүн
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#292321]">{set.nameMn}</h3>
                    <p className="mt-1.5 text-xs text-[#542B35]">{set.subtitleMn}</p>
                    <div className="mt-4 flex gap-2">
                      {items.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          className="h-14 w-14 overflow-hidden border border-[#D8BEB3]/70 bg-[#FAF7F2]"
                          title={p.name}
                        >
                          {p.images[0] && (
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </Link>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#292321]/75">
                      {set.ritualNoteMn}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#D8BEB3]/60 pt-4 flex items-center justify-between gap-3">
                    <span className="text-base font-semibold text-[#542B35]">
                      {formatMnt(total)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addMultipleToCart(set.productIds)}
                      className="inline-flex items-center gap-2 bg-[#542B35] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D]" />
                      Багц нэмэх
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Filter + Grid Layout */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 space-y-8 ${
            filtersOpen ? "block" : "hidden lg:block"
          }`}
        >
          {/* Brands Filter */}
          <div className="border-b border-[#D8BEB3]/60 pb-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#542B35]">
              Брэнд · Brands
            </h3>
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => setSelectedBrand("all")}
                className={`flex w-full items-center justify-between py-1.5 text-left text-xs transition-colors ${
                  selectedBrand === "all"
                    ? "font-semibold text-[#542B35]"
                    : "text-[#292321]/75 hover:text-[#542B35]"
                }`}
              >
                <span>Бүх брэнд</span>
                <span className="text-[#A18D80]">{allProducts.length}</span>
              </button>
              {brands.map((brand) => (
                <button
                  key={brand.key}
                  type="button"
                  onClick={() => setSelectedBrand(brand.key)}
                  className={`flex w-full items-center justify-between py-1.5 text-left text-xs transition-colors ${
                    selectedBrand === brand.key
                      ? "font-semibold text-[#542B35]"
                      : "text-[#292321]/75 hover:text-[#542B35]"
                  }`}
                >
                  <span className="uppercase tracking-[0.14em]">{brand.name}</span>
                  <span className="text-[#A18D80]">{brand.productCount}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Functional Category Filter */}
          <div className="border-b border-[#D8BEB3]/60 pb-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#542B35]">
              Ангилал · Categories
            </h3>
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`flex w-full items-center justify-between py-1.5 text-left text-xs transition-colors ${
                  selectedCategory === "all"
                    ? "font-semibold text-[#542B35]"
                    : "text-[#292321]/75 hover:text-[#542B35]"
                }`}
              >
                <span>Бүх ангилал</span>
                <span className="text-[#A18D80]">{allProducts.length}</span>
              </button>
              {FUNCTIONAL_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex w-full items-center justify-between py-1.5 text-left text-xs transition-colors ${
                    selectedCategory === cat.key
                      ? "font-semibold text-[#542B35]"
                      : "text-[#292321]/75 hover:text-[#542B35]"
                  }`}
                >
                  <span>{cat.nameMn}</span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[#A18D80]">
                    {cat.nameEn}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Ceiling Filter */}
          <div className="border-b border-[#D8BEB3]/60 pb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#542B35]">
                Үнийн хязгаар
              </h3>
              <span className="text-xs font-semibold text-[#292321]">
                {formatMnt(maxPrice)} хүртэл
              </span>
            </div>
            <input
              type="range"
              min={30000}
              max={220000}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Үнийн дээд хязгаар"
              className="mt-4 w-full accent-[#542B35]"
            />
            <div className="mt-1.5 flex justify-between text-[10px] text-[#A18D80]">
              <span>30,000₮</span>
              <span>220,000₮</span>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex w-full items-center justify-center gap-2 border border-[#542B35] py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#542B35] transition-colors hover:bg-[#542B35] hover:text-[#F6F0E7]"
            >
              <X className="h-3.5 w-3.5" />
              Шүүлтүүр цэвэрлэх
            </button>
          )}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="border border-[#D8BEB3]/70 bg-[#FAF7F2] px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#292321]">
                Сонгосон шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй
              </p>
              <p className="mt-2 text-xs text-[#A18D80]">
                Шүүлтүүрээ өөрчлөх эсвэл цэвэрлээд бүх 34 бүтээгдэхүүнийг үзнэ үү.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-[#542B35] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F6F0E7] hover:bg-[#292321]"
              >
                Бүх бүтээгдэхүүн харах
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
