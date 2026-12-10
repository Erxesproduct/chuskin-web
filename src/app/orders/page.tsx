"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrdersPage() {
  const router = useRouter();
  const { orders, hydrated, getOrderByNumber } = useStore();
  const [lookupCode, setLookupCode] = useState("");
  const [notFoundMsg, setNotFoundMsg] = useState<string | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFoundMsg(null);
    const trimmed = lookupCode.trim();
    if (!trimmed) return;
    const found = getOrderByNumber(trimmed);
    if (found) {
      router.push(`/orders/${found.orderNumber}`);
    } else {
      setNotFoundMsg(
        `"${trimmed}" дугаартай захиалга энэ төхөөрөмжид олдсонгүй. Захиалгын дугаараа шалгах эсвэл 88055670 дугаарт холбогдоно уу.`
      );
    }
  };

  return (
    <div className="bg-[#F6F0E7] min-h-[70vh]">
      <section className="bg-[#292321] py-14 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Order Tracking & Receipts
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            Захиалгын түүх ба төлөв хянах
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {/* Lookup Form */}
        <form
          onSubmit={handleLookup}
          className="border border-[#C5A46D]/50 bg-[#FAF7F2] p-6 sm:p-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
            Order Lookup
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[#292321]">
            Захиалгын дугаараар хайх
          </h2>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A18D80]" />
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder="Жишээ нь: CHU-20261210-1234"
                className="w-full border border-[#D8BEB3] bg-[#F6F0E7] py-3 pl-10 pr-4 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#542B35] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F0E7] hover:bg-[#292321]"
            >
              Төлөв шалгах
            </button>
          </div>
          {notFoundMsg && <p className="mt-3 text-xs text-[#542B35]">{notFoundMsg}</p>}
        </form>

        {/* Order List */}
        <div>
          <h2 className="font-serif text-3xl text-[#292321]">
            Таны захиалгууд ({hydrated ? orders.length : 0})
          </h2>

          {!hydrated ? (
            <p className="mt-6 text-sm text-[#A18D80]">Ачааллаж байна...</p>
          ) : orders.length === 0 ? (
            <div className="mt-6 border border-[#D8BEB3]/80 bg-[#FAF7F2] p-12 text-center">
              <Package className="mx-auto h-8 w-8 text-[#A18D80]" />
              <p className="mt-4 font-serif text-2xl text-[#292321]">
                Одоогоор бүртгэгдсэн захиалга алга
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-block bg-[#542B35] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F6F0E7]"
              >
                Бүтээгдэхүүн сонгох
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {orders.map((order) => {
                const statusMeta = getOrderStatusMeta(order.status);
                return (
                  <Link
                    key={order.orderNumber}
                    href={`/orders/${order.orderNumber}`}
                    className="group flex flex-col gap-4 border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 transition-colors hover:border-[#C5A46D] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-serif text-2xl font-medium text-[#542B35]">
                          {order.orderNumber}
                        </span>
                        <span className="border border-[#C5A46D]/60 bg-[#F6F0E7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#292321]">
                          {statusMeta.labelMn}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#A18D80]">
                        {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.items.length}{" "}
                        төрлийн бүтээгдэхүүн · {order.deliveryProvider}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-semibold text-[#292321]">
                        {formatMnt(order.totalMnt)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#C5A46D] transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
