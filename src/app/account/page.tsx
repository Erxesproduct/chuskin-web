"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, LogOut, Package, User } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function AccountPage() {
  const { account, hydrated } = useStore();
  return (
    <AccountPageInner
      key={hydrated ? `ready-${account.profile.phone}-${account.profile.fullName}` : "loading"}
    />
  );
}

function AccountPageInner() {
  const { account, orders, wishlist, saveAccount, signOutAccount } = useStore();
  const [fullName, setFullName] = useState(account.profile.fullName);
  const [phone, setPhone] = useState(account.profile.phone);
  const [email, setEmail] = useState(account.profile.email);
  const [city] = useState(account.profile.city || "Улаанбаатар");
  const [district, setDistrict] = useState(account.profile.district || "Сүхбаатар дүүрэг");
  const [addressLine, setAddressLine] = useState(account.profile.addressLine);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAccount({
      signedIn: true,
      profile: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city: city.trim() || "Улаанбаатар",
        district: district.trim(),
        addressLine: addressLine.trim(),
      },
    });
  };

  return (
    <div className="bg-[#F6F0E7] min-h-[70vh]">
      <section className="bg-[#292321] py-14 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
              Client Profile
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
              {account.signedIn && account.profile.fullName
                ? `Сайн байна уу, ${account.profile.fullName}`
                : "Миний бүртгэл"}
            </h1>
          </div>
          {account.signedIn && (
            <button
              type="button"
              onClick={signOutAccount}
              className="inline-flex items-center gap-2 border border-[#C5A46D]/50 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F6F0E7] hover:bg-[#542B35] self-start"
            >
              <LogOut className="h-3.5 w-3.5 text-[#C5A46D]" />
              Гарах
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Profile Form */}
          <div className="lg:col-span-7 border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-[#542B35]" />
              <h2 className="font-serif text-2xl font-medium text-[#292321]">
                Хэрэглэгчийн мэдээлэл ба хүргэлтийн хаяг
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#A18D80]">
              Мэдээллээ хадгалснаар захиалга өгөх үед таны утас, имэйл болон хүргэлтийн хаяг
              автоматаар бөглөгдөнө.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#542B35]">
                    Овог нэр *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Таны бүтэн нэр"
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm text-[#292321] focus:border-[#542B35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#542B35]">
                    Утасны дугаар *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="88001122"
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm text-[#292321] focus:border-[#542B35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#542B35]">
                    Имэйл хаяг
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm text-[#292321] focus:border-[#542B35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#542B35]">
                    Дүүрэг / Аймаг
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm text-[#292321] focus:border-[#542B35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#542B35]">
                  Хүргэлтийн дэлгэрэнгүй хаяг
                </label>
                <textarea
                  rows={3}
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Хороо, байр, орц, давхар, тоот..."
                  className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm text-[#292321] focus:border-[#542B35] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#542B35] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#292321]"
              >
                Мэдээлэл хадгалах
              </button>
            </form>
          </div>

          {/* Orders & Wishlist Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Package className="h-4 w-4 text-[#542B35]" />
                  <h2 className="font-serif text-xl font-medium text-[#292321]">
                    Миний захиалгууд ({orders.length})
                  </h2>
                </div>
                <Link
                  href="/orders"
                  className="text-[11px] uppercase tracking-[0.18em] text-[#542B35] hover:text-[#C5A46D]"
                >
                  Бүгд →
                </Link>
              </div>

              {orders.length === 0 ? (
                <p className="mt-4 text-xs text-[#A18D80]">Одоогоор бүртгэгдсэн захиалга алга.</p>
              ) : (
                <ul className="mt-4 divide-y divide-[#D8BEB3]/60">
                  {orders.slice(0, 4).map((order) => (
                    <li key={order.orderNumber} className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <Link
                          href={`/orders/${order.orderNumber}`}
                          className="text-xs font-semibold text-[#542B35] hover:underline"
                        >
                          {order.orderNumber}
                        </Link>
                        <p className="text-[11px] text-[#A18D80]">
                          {getOrderStatusMeta(order.status).labelMn}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#292321]">
                        {formatMnt(order.totalMnt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-[#542B35]" />
                <div>
                  <p className="font-serif text-xl text-[#292321]">Хүслийн жагсаалт</p>
                  <p className="text-xs text-[#A18D80]">{wishlist.length} бүтээгдэхүүн хадгалсан</p>
                </div>
              </div>
              <Link
                href="/wishlist"
                className="border border-[#542B35] px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#542B35] hover:bg-[#542B35] hover:text-[#F6F0E7]"
              >
                Үзэх
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
