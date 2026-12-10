"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    hydrated,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <div className="bg-[#F6F0E7] min-h-[70vh]">
      <section className="bg-[#292321] py-14 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Shopping Bag
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            Худалдан авалтын сагс ({hydrated ? cartCount : 0})
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {!hydrated ? (
          <div className="py-20 text-center text-sm text-[#A18D80]">Сагс ачааллаж байна...</div>
        ) : cart.length === 0 ? (
          <div className="mx-auto max-w-md border border-[#D8BEB3]/80 bg-[#FAF7F2] px-8 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#C5A46D]/60 text-[#542B35]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-[#292321]">Таны сагс хоосон байна</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A18D80]">
              CHUNIQ болон Япон үйлдвэрлэгчдийн арьс арчилгааны цуглуулгаас сонголтоо хийнэ үү.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block bg-[#542B35] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F6F0E7] hover:bg-[#292321]"
            >
              Бүтээгдэхүүн үзэх
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="border border-[#D8BEB3]/80 bg-[#FAF7F2]">
                <div className="flex items-center justify-between border-b border-[#D8BEB3]/70 px-6 py-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#542B35]">
                    Сонгосон бүтээгдэхүүнүүд
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-[#A18D80] hover:text-[#542B35]"
                  >
                    Сагс хоослох
                  </button>
                </div>

                <ul className="divide-y divide-[#D8BEB3]/60">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    const price = getEffectivePrice(product);

                    return (
                      <li
                        key={item.productId}
                        className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center"
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          className="h-28 w-24 shrink-0 overflow-hidden border border-[#D8BEB3]/60 bg-[#EFE7DC]"
                        >
                          {product.images[0] && (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </Link>

                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#A18D80]">
                            {product.brandName} {product.size ? `· ${product.size}` : ""}
                          </p>
                          <Link
                            href={`/products/${product.slug}`}
                            className="mt-1 block font-serif text-xl font-medium text-[#292321] hover:text-[#542B35]"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-xs text-[#A18D80]">
                            Нэгж үнэ: {formatMnt(price)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-5 sm:justify-end">
                          <div className="flex items-center border border-[#D8BEB3] bg-[#F6F0E7]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, item.quantity - 1)}
                              aria-label="Хасах"
                              className="px-3 py-2 text-[#292321] hover:text-[#542B35]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-10 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, item.quantity + 1)}
                              aria-label="Нэмэх"
                              className="px-3 py-2 text-[#292321] hover:text-[#542B35]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="w-24 text-right text-base font-semibold text-[#292321]">
                            {formatMnt(price * item.quantity)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label="Устгах"
                            className="p-2 text-[#A18D80] hover:text-[#542B35]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-28 border border-[#C5A46D]/60 bg-[#FAF7F2] p-6 sm:p-7 space-y-5">
                <h2 className="font-serif text-2xl font-medium text-[#292321]">
                  Захиалгын хураангуй
                </h2>
                <div className="space-y-2.5 text-sm border-y border-[#D8BEB3]/70 py-4">
                  <div className="flex justify-between text-[#292321]/80">
                    <span>Бүтээгдэхүүний дүн</span>
                    <span>{formatMnt(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#292321]/80">
                    <span>BOOKLO хүргэлт (24–72 цаг)</span>
                    <span>6,000₮</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-semibold text-[#292321]">
                    <span>Нийт дүн</span>
                    <span className="text-[#542B35]">{formatMnt(cartSubtotal + 6000)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 bg-[#542B35] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
                >
                  Захиалга баталгаажуулах
                  <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
                </Link>

                <p className="text-[11px] leading-relaxed text-[#A18D80]">
                  Очир төвөөс өөрийн биеэр авах сонголтыг захиалгын хуудсан дээрээс үнэгүй (0₮)
                  сонгох боломжтой.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
