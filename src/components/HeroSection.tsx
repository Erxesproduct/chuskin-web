"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import type { ProductRecord } from "@/lib/types";

interface HeroSectionProps {
  featuredProducts: ProductRecord[];
}

export function HeroSection({ featuredProducts }: HeroSectionProps) {
  const leadProduct = featuredProducts[0];
  const secondaryProducts = featuredProducts.slice(1, 3);

  return (
    <section className="relative overflow-hidden bg-[#292321] text-[#F6F0E7]">
      {/* Bespoke Studio Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/editorial/hero-atelier.jpg"
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#292321]/95 via-[#542B35]/78 to-[#292321]/70" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#292321] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[#C5A46D]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#DFC79F]">
                CHUNIQ — The Art of Skincare
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] font-medium leading-[0.98] tracking-[0.02em] text-[#F6F0E7]">
              SKINCARE,
              <span className="block italic font-normal text-[#DFC79F] mt-1">
                REDEFINED.
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#F6F0E7]/85 font-light">
              Монгол гүүний эхэсийн онцлог найрлагыг Японы гоо сайхны үйлдвэрлэлийн технологитой
              хослуулсан CHUNIQ арьс арчилгааны ертөнцөд тавтай морил.
            </p>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-3 bg-[#C5A46D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#292321] transition-all duration-300 hover:bg-[#DFC79F]"
              >
                Бүтээгдэхүүн үзэх
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-3 border border-[#C5A46D]/60 px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#542B35]/70"
              >
                CHUNIQ-ийн тухай
              </Link>
            </div>

            {/* Quiet Editorial Footer Metadata */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#C5A46D]/25 pt-7 max-w-lg">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">Origin</p>
                <p className="mt-1 font-serif text-base text-[#F6F0E7]">Монгол түүхий эд</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">Craft</p>
                <p className="mt-1 font-serif text-base text-[#F6F0E7]">Япон технологи</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">Signature</p>
                <p className="mt-1 font-serif text-base text-[#F6F0E7]">Your Skin.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Product Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              {/* Primary Centerpiece Bottle */}
              {leadProduct && (
                <Link
                  href={`/products/${leadProduct.slug}`}
                  className="group col-span-7 sm:col-span-7 relative overflow-hidden border border-[#C5A46D]/45 bg-[#FAF7F2] shadow-2xl"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#F2EAE0]">
                    {leadProduct.images[0] && (
                      <img
                        src={leadProduct.images[0]}
                        alt={leadProduct.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="bg-[#292321]/95 px-4 py-3.5 border-t border-[#C5A46D]/40">
                    <p className="text-[9px] uppercase tracking-[0.24em] text-[#C5A46D]">
                      Signature Highlight
                    </p>
                    <p className="mt-0.5 truncate font-serif text-base sm:text-lg text-[#F6F0E7]">
                      {leadProduct.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#DFC79F]">
                      {formatMnt(getEffectivePrice(leadProduct))}
                    </p>
                  </div>
                </Link>
              )}

              {/* Secondary Editorial Stack */}
              <div className="col-span-5 flex flex-col gap-4">
                {secondaryProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group overflow-hidden border border-[#C5A46D]/35 bg-[#FAF7F2] shadow-xl"
                  >
                    <div className="aspect-[4/3.6] overflow-hidden bg-[#F2EAE0]">
                      {product.images[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="bg-[#3B3330]/95 px-3.5 py-2.5 border-t border-[#C5A46D]/30">
                      <p className="truncate font-serif text-sm text-[#F6F0E7]">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-[#DFC79F]">
                        {formatMnt(getEffectivePrice(product))}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
