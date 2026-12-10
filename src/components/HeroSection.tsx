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
          className="h-full w-full object-cover opacity-50 sm:opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#292321]/92 via-[#542B35]/80 to-[#292321]/95 lg:bg-gradient-to-r lg:from-[#292321]/95 lg:via-[#542B35]/78 lg:to-[#292321]/70" />
        <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-[#292321] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5 sm:space-y-7"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="h-px w-7 sm:w-10 bg-[#C5A46D]" />
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.24em] sm:tracking-[0.32em] text-[#DFC79F]">
                CHUNIQ — The Art of Skincare
              </span>
            </div>

            <h1 className="font-serif text-[40px] sm:text-6xl lg:text-[74px] font-medium leading-[0.98] tracking-[0.015em] text-[#F6F0E7]">
              SKINCARE,
              <span className="block italic font-normal text-[#DFC79F] mt-1">
                REDEFINED.
              </span>
            </h1>

            <p className="max-w-xl text-[13.5px] sm:text-base leading-relaxed text-[#F6F0E7]/85 font-light">
              Монгол гүүний эхэсийн онцлог найрлагыг Японы гоо сайхны үйлдвэрлэлийн технологитой
              хослуулсан CHUNIQ арьс арчилгааны ертөнцөд тавтай морил.
            </p>

            {/* Mobile-First Balanced CTA Pair */}
            <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:flex sm:flex-row sm:items-center sm:gap-3.5 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2.5 bg-[#C5A46D] px-6 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#292321] transition-all duration-300 hover:bg-[#DFC79F]"
              >
                Бүтээгдэхүүн үзэх
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 border border-[#C5A46D]/60 px-6 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#F6F0E7] transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#542B35]/70"
              >
                CHUNIQ-ийн тухай
              </Link>
            </div>

            {/* Quiet Editorial Metadata Strip */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-t border-[#C5A46D]/25 pt-5 sm:pt-7 max-w-lg">
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#C5A46D]">
                  Origin
                </p>
                <p className="mt-1 font-serif text-sm sm:text-base leading-tight text-[#F6F0E7]">
                  Монгол түүхий эд
                </p>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#C5A46D]">
                  Craft
                </p>
                <p className="mt-1 font-serif text-sm sm:text-base leading-tight text-[#F6F0E7]">
                  Япон технологи
                </p>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#C5A46D]">
                  Signature
                </p>
                <p className="mt-1 font-serif text-sm sm:text-base leading-tight text-[#F6F0E7]">
                  Your Skin.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Product Showcase — Intentional Mobile Swipe Strip + Desktop Editorial Plinth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Mobile Horizontal Editorial Showcase */}
            <div className="flex sm:hidden gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1">
              {featuredProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="snap-start shrink-0 w-[68vw] max-w-[260px] overflow-hidden border border-[#C5A46D]/45 bg-[#FAF7F2] shadow-xl"
                >
                  <div className="aspect-[4/4.2] overflow-hidden bg-[#F2EAE0]">
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="bg-[#292321]/95 px-3.5 py-3 border-t border-[#C5A46D]/35">
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#C5A46D]">
                      {index === 0 ? "Signature Highlight" : "CHUNIQ Collection"}
                    </p>
                    <p className="mt-0.5 truncate font-serif text-base text-[#F6F0E7]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#DFC79F]">
                      {formatMnt(getEffectivePrice(product))}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Tablet & Desktop Editorial Composition */}
            <div className="hidden sm:grid grid-cols-12 gap-4 items-end">
              {leadProduct && (
                <Link
                  href={`/products/${leadProduct.slug}`}
                  className="group col-span-7 relative overflow-hidden border border-[#C5A46D]/45 bg-[#FAF7F2] shadow-2xl"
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
                    <p className="mt-0.5 truncate font-serif text-lg text-[#F6F0E7]">
                      {leadProduct.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#DFC79F]">
                      {formatMnt(getEffectivePrice(leadProduct))}
                    </p>
                  </div>
                </Link>
              )}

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
