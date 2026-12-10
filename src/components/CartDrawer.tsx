"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#292321]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Худалдан авалтын сагс"
      onClick={() => setCartDrawerOpen(false)}
    >
      <div
        className="flex h-[100dvh] w-full max-w-md flex-col bg-[#F6F0E7] shadow-2xl border-l border-[#C5A46D]/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D8BEB3]/70 px-6 py-5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#A18D80]">
              Shopping Bag
            </p>
            <h2 className="mt-0.5 font-serif text-2xl font-medium text-[#292321]">
              Таны сагс ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Сагс хаах"
            className="flex h-9 w-9 items-center justify-center border border-[#D8BEB3] text-[#292321] transition-colors hover:border-[#542B35] hover:text-[#542B35]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-16">
              <div className="flex h-16 w-16 items-center justify-center border border-[#C5A46D]/50 text-[#542B35]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-5 font-serif text-2xl text-[#292321]">Таны сагс хоосон байна</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A18D80]">
                CHUNIQ, LUNAS, VIEVIC болон SHANGPREE цуглуулгаас өөрт тохирох арьс арчилгаагаа сонгоно уу.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-7 bg-[#542B35] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
              >
                Бүтээгдэхүүн үзэх
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#D8BEB3]/60">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const price = getEffectivePrice(product);

                return (
                  <li key={item.productId} className="flex gap-4 py-5 first:pt-0">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="h-24 w-20 shrink-0 overflow-hidden bg-[#EFE7DC] border border-[#D8BEB3]/50"
                    >
                      {product.images[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A18D80]">
                              {product.brandName}
                            </p>
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="mt-0.5 block font-serif text-base font-medium leading-snug text-[#292321] hover:text-[#542B35]"
                            >
                              {product.name}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label="Устгах"
                            className="p-1 text-[#A18D80] transition-colors hover:text-[#542B35]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#D8BEB3] bg-[#FAF7F2]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, item.quantity - 1)}
                            aria-label="Хасах"
                            className="px-2.5 py-1.5 text-[#292321] hover:text-[#542B35]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, item.quantity + 1)}
                            aria-label="Нэмэх"
                            className="px-2.5 py-1.5 text-[#292321] hover:text-[#542B35]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#292321]">
                          {formatMnt(price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#D8BEB3]/70 bg-[#FAF7F2] px-5 sm:px-6 py-4 sm:py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#292321]/75">
                <span>Бүтээгдэхүүний дүн</span>
                <span>{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#A18D80]">
                <span>BOOKLO хүргэлт (24–72 цаг)</span>
                <span>6,000₮</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#D8BEB3]/60 text-base font-semibold text-[#292321]">
                <span>Нийт (хүргэлттэй)</span>
                <span className="text-[#542B35]">{formatMnt(cartSubtotal + 6000)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#542B35] py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
              >
                Захиалга баталгаажуулах
                <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
              </Link>
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="border border-[#292321]/30 py-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#292321] transition-colors hover:border-[#542B35] hover:text-[#542B35]"
              >
                Сагс дэлгэрэнгүй үзэх
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
