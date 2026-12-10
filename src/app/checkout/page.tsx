"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, CreditCard, FileText, Lock, Truck } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { DELIVERY_ZONES, getDeliveryZone } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type {
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

export default function CheckoutPage() {
  const { hydrated, account } = useStore();
  if (!hydrated) {
    return (
      <div className="bg-[#F6F0E7] py-28 text-center text-sm text-[#A18D80]">
        Захиалгын хуудас ачааллаж байна...
      </div>
    );
  }
  return <CheckoutForm key={`checkout-${account.profile.phone}`} />;
}

function CheckoutForm() {
  const router = useRouter();
  const { cart, cartSubtotal, account, saveOrder, clearCart } = useStore();

  const [fullName, setFullName] = useState(account.profile.fullName);
  const [phone, setPhone] = useState(account.profile.phone);
  const [email, setEmail] = useState(account.profile.email);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_standard");
  const [district, setDistrict] = useState(account.profile.district || "Сүхбаатар дүүрэг");
  const [addressLine, setAddressLine] = useState(account.profile.addressLine);
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeZone = getDeliveryZone(deliveryZone);
  const totalMnt = cartSubtotal + activeZone.feeMnt;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!agreedTerms) {
      setErrorMessage("Үйлчилгээний нөхцөлийг зөвшөөрч баталгаажуулна уу.");
      return;
    }

    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setErrorMessage("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: deliveryZone === "countryside_cargo" ? district : "Улаанбаатар",
            district,
            addressLine:
              deliveryZone === "boutique_pickup"
                ? "Очир төв, Сүхбаатар дүүрэг, 1-р хороо, Улаанбаатар хот"
                : addressLine.trim(),
            notes: notes.trim() || undefined,
          },
        }),
      });

      const data = (await res.json()) as { ok?: boolean; order?: StoredOrder; error?: string };
      if (!res.ok || !data.order) {
        setErrorMessage(data.error || "Захиалга үүсгэхэд алдаа гарлаа.");
        setSubmitting(false);
        return;
      }

      saveOrder(data.order);
      clearCart();
      router.push(`/orders/${data.order.orderNumber}`);
    } catch {
      setErrorMessage("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#F6F0E7] py-24 px-4">
        <div className="mx-auto max-w-md border border-[#D8BEB3]/80 bg-[#FAF7F2] p-10 text-center">
          <h1 className="font-serif text-3xl text-[#292321]">Таны сагс хоосон байна</h1>
          <p className="mt-2 text-xs text-[#A18D80]">
            Захиалга хийхийн тулд эхлээд бүтээгдэхүүнээ сагсанд нэмнэ үү.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-[#542B35] px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F6F0E7]"
          >
            Дэлгүүр рүү буцах
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F0E7]">
      <section className="bg-[#292321] py-12 text-[#F6F0E7] border-b border-[#C5A46D]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
            Secure Luxury Checkout
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium">Захиалга баталгаажуулах</h1>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-7xl px-4 py-8 sm:py-12 pb-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Checkout Steps */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Customer Contact */}
            <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-4 sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                01 · Хүлээн авагчийн мэдээлэл
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                    Овог нэр *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Таны бүтэн нэр"
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                    Утасны дугаар *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="88001122"
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                    Имэйл хаяг (И-Баримт болон баталгаажуулалт хүлээн авах)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Delivery Zone */}
            <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-4 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 text-[#542B35]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  02 · Хүргэлтийн бүс сонгох (BOOKLO)
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {DELIVERY_ZONES.map((zone) => {
                  const selected = deliveryZone === zone.code;
                  return (
                    <label
                      key={zone.code}
                      className={`flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors ${
                        selected
                          ? "border-[#542B35] bg-[#F6F0E7]"
                          : "border-[#D8BEB3]/70 bg-transparent hover:border-[#C5A46D]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={selected}
                          onChange={() => {
                            setDeliveryZone(zone.code);
                            setDistrict(zone.districts[0]);
                          }}
                          className="mt-1 accent-[#542B35]"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#292321]">{zone.nameMn}</p>
                          <p className="mt-0.5 text-xs text-[#292321]/70">{zone.coverageMn}</p>
                          <p className="mt-1 text-[11px] text-[#A18D80]">{zone.estimatedTimeMn}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-[#542B35]">
                        {zone.feeMnt === 0 ? "0₮" : formatMnt(zone.feeMnt)}
                      </span>
                    </label>
                  );
                })}
              </div>

              {deliveryZone !== "boutique_pickup" && (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                      Дүүрэг / Аймаг *
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                    >
                      {activeZone.districts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                      Нэмэлт тэмдэглэл
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Орцны код, хүргэх цагийн хүсэлт..."
                      className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                      Дэлгэрэнгүй хаяг *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="Хороо, гудамж, хотхон, байр, орц, давхар, тоот..."
                      className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* Step 3: Payment Method (QPay & Bank) */}
            <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-4 sm:p-7">
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-4 w-4 text-[#542B35]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  03 · Төлбөрийн хэлбэр
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 ${
                    paymentMethod === "qpay"
                      ? "border-[#542B35] bg-[#F6F0E7]"
                      : "border-[#D8BEB3]/70"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "qpay"}
                    onChange={() => setPaymentMethod("qpay")}
                    className="mt-1 accent-[#542B35]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#292321]">QPay QR / Банкны апп</p>
                    <p className="mt-1 text-xs text-[#A18D80]">
                      Хаан, Голомт, ХХБ, Хас, SocialPay зэрэг апп-аар шууд төлөх нэхэмжлэх үүсгэнэ.
                    </p>
                  </div>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 ${
                    paymentMethod === "bank_transfer"
                      ? "border-[#542B35] bg-[#F6F0E7]"
                      : "border-[#D8BEB3]/70"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "bank_transfer"}
                    onChange={() => setPaymentMethod("bank_transfer")}
                    className="mt-1 accent-[#542B35]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#292321]">Дансаар шилжүүлэх</p>
                    <p className="mt-1 text-xs text-[#A18D80]">
                      Захиалгын дугаарыг гүйлгээний утга дээр бичиж шилжүүлнэ.
                    </p>
                  </div>
                </label>
              </div>
            </section>

            {/* Step 4: eBarimt Receipt */}
            <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-4 sm:p-7">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[#542B35]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
                  04 · eBarimt Цахим баримт
                </p>
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEbarimtType("individual")}
                  className={`flex-1 border py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                    ebarimtType === "individual"
                      ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                      : "border-[#D8BEB3] bg-[#F6F0E7] text-[#292321]"
                  }`}
                >
                  Хувь хүн
                </button>
                <button
                  type="button"
                  onClick={() => setEbarimtType("organization")}
                  className={`flex-1 border py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                    ebarimtType === "organization"
                      ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                      : "border-[#D8BEB3] bg-[#F6F0E7] text-[#292321]"
                  }`}
                >
                  Байгууллага (B2B)
                </button>
              </div>

              {ebarimtType === "organization" && (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                      Байгууллагын РД (7 оронтой) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={7}
                      value={companyRegister}
                      onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                      placeholder="1234567"
                      className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#542B35]">
                      Байгууллагын нэр
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="ХХК нэр"
                      className="mt-1.5 w-full border border-[#D8BEB3] bg-[#F6F0E7] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#542B35] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 border border-[#C5A46D]/60 bg-[#FAF7F2] p-6 sm:p-7 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#292321]">Таны захиалга</h2>

              <ul className="divide-y divide-[#D8BEB3]/60 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const price = getEffectivePrice(product);
                  return (
                    <li key={item.productId} className="flex items-center gap-3.5 py-3.5 first:pt-0">
                      <div className="h-16 w-14 shrink-0 overflow-hidden border border-[#D8BEB3]/60 bg-[#EFE7DC]">
                        {product.images[0] && (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-base text-[#292321]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#A18D80]">
                          {item.quantity} × {formatMnt(price)}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#292321]">
                        {formatMnt(price * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-2 border-y border-[#D8BEB3]/70 py-4 text-sm">
                <div className="flex justify-between text-[#292321]/80">
                  <span>Бүтээгдэхүүний дүн</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#292321]/80">
                  <span>Хүргэлт ({activeZone.provider})</span>
                  <span>
                    {activeZone.feeMnt === 0 ? "0₮" : formatMnt(activeZone.feeMnt)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#A18D80]">
                  <span>НӨАТ (10% багтсан)</span>
                  <span>{formatMnt(Math.round(totalMnt / 11))}</span>
                </div>
                <div className="flex justify-between pt-2 text-lg font-semibold text-[#292321]">
                  <span>Нийт төлөх</span>
                  <span className="text-[#542B35]">{formatMnt(totalMnt)}</span>
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#292321]/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 accent-[#542B35]"
                />
                <span>
                  <Link href="/delivery" className="underline text-[#542B35]">
                    Үйлчилгээний нөхцөл болон хүргэлтийн журам
                  </Link>
                  -тай танилцаж зөвшөөрсөн.
                </span>
              </label>

              {errorMessage && (
                <div className="border border-[#542B35] bg-[#542B35]/10 px-4 py-3 text-xs text-[#542B35]">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 bg-[#542B35] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F0E7] transition-colors hover:bg-[#292321] disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5 text-[#C5A46D]" />
                {submitting ? "Захиалга үүсгэж байна..." : "Захиалга баталгаажуулах"}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#A18D80]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#C5A46D]" />
                Төлбөр баталгаажсанаар 24–72 цагт BOOKLO хүргэлтэд гарна.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
