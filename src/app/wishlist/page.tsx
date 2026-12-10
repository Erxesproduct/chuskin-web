"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#F6F0E7] min-h-[70vh]">
      <section className="bg-[#292321] py-14 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Saved Selections
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            Хүслийн жагсаалт ({hydrated ? products.length : 0})
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {!hydrated ? (
          <div className="py-20 text-center text-sm text-[#A18D80]">Ачааллаж байна...</div>
        ) : products.length === 0 ? (
          <div className="mx-auto max-w-md border border-[#D8BEB3]/80 bg-[#FAF7F2] px-8 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#C5A46D]/60 text-[#542B35]">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-[#292321]">
              Хадгалсан бүтээгдэхүүн алга
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A18D80]">
              Таалагдсан арьс арчилгааны бүтээгдэхүүнүүдээ зүрхэн дээр дарж энд хадгалаарай.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block bg-[#542B35] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] hover:bg-[#292321]"
            >
              Дэлгүүр үзэх
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
