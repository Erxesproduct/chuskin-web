import React from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Дэлгүүр · Бүх бүтээгдэхүүн",
  description:
    "CHUNIQ, LUNAS, VIEVIC, SHANGPREE брэндүүдийн албан ёсны арьс арчилгааны бүтээгдэхүүний бүрэн каталог.",
};

interface ShopPageProps {
  searchParams: Promise<{
    brand?: string;
    category?: string;
    sort?: string;
    q?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;

  return (
    <div className="bg-[#F6F0E7]">
      <section className="bg-[#292321] text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Official Skincare Boutique
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium">
            Бүтээгдэхүүний цуглуулга
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F0E7]/75">
            CHUNIQ, LUNAS, VIEVIC болон SHANGPREE брэндүүдийн албан ёсны 34 бүтээгдэхүүн — бодит
            үнэ, бүрэн найрлага, хэрэглэх заавартай.
          </p>
        </div>
      </section>

      <ShopCatalogClient
        initialBrand={params.brand || ""}
        initialCategory={params.category || ""}
        initialSort={params.sort || "featured"}
        initialQuery={params.q || ""}
      />
    </div>
  );
}
