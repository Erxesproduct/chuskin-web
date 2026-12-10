"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Printer,
  QrCode,
  Receipt,
  Truck,
} from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import {
  ORDER_STATUS_FLOW,
  getDeliveryZone,
  getOrderStatusMeta,
} from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrderConfirmationPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { hydrated, getOrderByNumber } = useStore();
  const order = getOrderByNumber(orderNumber);

  if (!hydrated) {
    return (
      <div className="bg-[#F6F0E7] py-28 text-center text-sm text-[#A18D80]">
        Захиалгын мэдээлэл ачааллаж байна...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-[#F6F0E7] py-24 px-4">
        <div className="mx-auto max-w-md border border-[#D8BEB3]/80 bg-[#FAF7F2] p-10 text-center">
          <h1 className="font-serif text-3xl text-[#292321]">Захиалга олдсонгүй</h1>
          <p className="mt-2 text-xs text-[#A18D80]">
            &ldquo;{orderNumber}&rdquo; дугаартай захиалга энэ хөтөч дээр хадгалагдаагүй байна.
          </p>
          <Link
            href="/orders"
            className="mt-6 inline-block bg-[#542B35] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F6F0E7]"
          >
            Захиалгууд руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const currentStatus = getOrderStatusMeta(order.status);
  const zone = getDeliveryZone(order.deliveryZone);
  const progressSteps = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="bg-[#F6F0E7] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Confirmation Header */}
        <div className="border border-[#C5A46D]/60 bg-[#292321] p-7 sm:p-9 text-[#F6F0E7]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#C5A46D]">
                <CheckCircle2 className="h-4 w-4" />
                Order Confirmed
              </div>
              <h1 className="mt-2 font-serif text-2xl sm:text-5xl font-medium break-all sm:break-normal">
                Захиалга #{order.orderNumber}
              </h1>
              <p className="mt-2 text-xs text-[#F6F0E7]/75">
                Огноо: {new Date(order.createdAt).toLocaleString("mn-MN")} · Төлөв:{" "}
                <strong className="text-[#DFC79F]">{currentStatus.labelMn}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 border border-[#C5A46D] px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F0E7] hover:bg-[#C5A46D] hover:text-[#292321] self-start"
            >
              <Printer className="h-4 w-4" />
              Баримт хэвлэх
            </button>
          </div>
        </div>

        {/* 6-Stage Order Status Timeline */}
        <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Truck className="h-4 w-4 text-[#542B35]" />
            <h2 className="font-serif text-2xl font-medium text-[#292321]">
              Захиалгын төлөвийн явц
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {progressSteps.map((step) => {
              const reached = currentStatus.stepIndex >= step.stepIndex;
              const isCurrent = currentStatus.code === step.code;
              return (
                <div
                  key={step.code}
                  className={`border p-3.5 ${
                    isCurrent
                      ? "border-[#542B35] bg-[#542B35] text-[#F6F0E7]"
                      : reached
                        ? "border-[#C5A46D] bg-[#F6F0E7] text-[#292321]"
                        : "border-[#D8BEB3]/50 bg-[#F6F0E7]/50 text-[#A18D80]"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.2em]">0{step.stepIndex}</p>
                  <p className="mt-1.5 text-xs font-semibold leading-snug">{step.labelMn}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* QPay & eBarimt Panels */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* QPay Payment Box */}
          <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <QrCode className="h-5 w-5 text-[#542B35]" />
                <h2 className="font-serif text-2xl font-medium text-[#292321]">
                  {order.paymentMethod === "qpay" ? "QPay Нэхэмжлэх" : "Дансаар шилжүүлэх"}
                </h2>
              </div>
              <span className="text-sm font-semibold text-[#542B35]">
                {formatMnt(order.totalMnt)}
              </span>
            </div>

            {order.qpayInvoice ? (
              <>
                {order.qpayInvoice.mode === "architecture_preview" && (
                  <div className="flex items-start gap-2.5 border border-[#C5A46D] bg-[#F6F0E7] p-3.5 text-xs leading-relaxed text-[#292321]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#542B35]" />
                    <span>
                      <strong>Интеграцийн урьдчилсан горим:</strong> Live QPay QR үүсгэхийн тулд
                      erxes 3.0 Admin (<code>Settings → Payments → QPay</code>) болон Vercel
                      орчны хувьсагчид мерчантын мэдээллээ оруулна уу.
                    </span>
                  </div>
                )}

                {order.qpayInvoice.qrImageUrl ? (
                  <div className="flex justify-center bg-white p-4 border border-[#D8BEB3]">
                    <img
                      src={order.qpayInvoice.qrImageUrl}
                      alt="QPay QR Code"
                      className="h-44 w-44 object-contain"
                    />
                  </div>
                ) : (
                  <div className="border border-dashed border-[#C5A46D] bg-[#F6F0E7] p-5 text-center">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#A18D80]">
                      QPay Invoice Reference
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#542B35]">
                      {order.qpayInvoice.invoiceId}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A18D80]">
                    Банкны аппликейшнүүд (QPay Deep-Links)
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {order.qpayInvoice.deepLinks.slice(0, 8).map((bank) => (
                      <a
                        key={bank.name}
                        href={bank.link}
                        className="border border-[#D8BEB3] bg-[#F6F0E7] px-3 py-2 text-center text-xs font-medium text-[#292321] transition-colors hover:border-[#542B35] hover:text-[#542B35]"
                      >
                        {bank.description}
                      </a>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2 text-xs leading-relaxed text-[#292321]/80">
                <p>
                  Төлбөрөө шилжүүлэхдээ гүйлгээний утга дээр{" "}
                  <strong className="text-[#542B35]">{order.orderNumber}</strong> гэж заавал бичнэ
                  үү.
                </p>
                <p>Лавлах утас: 88055670 · ceo@chuskin.mn</p>
              </div>
            )}
          </section>

          {/* eBarimt Receipt Box */}
          <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Receipt className="h-5 w-5 text-[#542B35]" />
                <h2 className="font-serif text-2xl font-medium text-[#292321]">
                  eBarimt Цахим баримт
                </h2>
              </div>
              <span className="border border-[#C5A46D]/60 bg-[#F6F0E7] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#542B35]">
                {order.ebarimt.type === "organization" ? "Байгууллага" : "Хувь хүн"}
              </span>
            </div>

            {order.ebarimt.mode === "architecture_preview" && (
              <div className="flex items-start gap-2.5 border border-[#C5A46D] bg-[#F6F0E7] p-3.5 text-xs leading-relaxed text-[#292321]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#542B35]" />
                <span>
                  <strong>PosAPI 3.0 хүлээгдэж байна:</strong> Албан ёсны сугалааны дугаар болон
                  ДДТД erxes 3.0 Admin (<code>Settings → Integrations → eBarimt</code>) холбогдсоны
                  дараа төлбөр баталгаажмагц автоматаар олгогдоно.
                </span>
              </div>
            )}

            <dl className="divide-y divide-[#D8BEB3]/60 text-xs">
              <div className="flex justify-between gap-3 py-2.5">
                <dt className="text-[#A18D80] shrink-0">Баримтын ID / ДДТД</dt>
                <dd className="font-mono text-[#292321] break-all text-right">{order.ebarimt.ddtd}</dd>
              </div>
              {order.ebarimt.companyRegister && (
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#A18D80]">Байгууллагын РД</dt>
                  <dd className="font-semibold text-[#292321]">
                    {order.ebarimt.companyRegister}
                    {order.ebarimt.companyName ? ` (${order.ebarimt.companyName})` : ""}
                  </dd>
                </div>
              )}
              <div className="flex justify-between py-2.5">
                <dt className="text-[#A18D80]">Нийт дүн</dt>
                <dd className="font-semibold text-[#292321]">
                  {formatMnt(order.ebarimt.totalAmountMnt)}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#A18D80]">НӨАТ (10%)</dt>
                <dd className="text-[#292321]">{formatMnt(order.ebarimt.vatAmountMnt)}</dd>
              </div>
              {order.ebarimt.lotteryNumber && (
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#A18D80]">Сугалааны дугаар</dt>
                  <dd className="font-semibold text-[#542B35]">{order.ebarimt.lotteryNumber}</dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        {/* Full Printable Line-Item Receipt */}
        <section className="border border-[#D8BEB3]/80 bg-[#FAF7F2] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 border-b border-[#D8BEB3]/70 pb-6 sm:grid-cols-2 text-xs">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C5A46D]">
                Хүлээн авагч
              </p>
              <p className="mt-2 font-serif text-xl text-[#292321]">{order.customer.fullName}</p>
              <p className="mt-1 text-[#292321]/80">Утас: {order.customer.phone}</p>
              {order.customer.email && (
                <p className="text-[#292321]/80">Имэйл: {order.customer.email}</p>
              )}
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C5A46D]">
                Хүргэлтийн мэдээлэл
              </p>
              <p className="mt-2 font-semibold text-[#292321]">{zone.nameMn}</p>
              <p className="mt-1 text-[#292321]/80">
                {order.customer.district}, {order.customer.addressLine}
              </p>
              <p className="mt-1 text-[#A18D80]">{order.estimatedDelivery}</p>
            </div>
          </div>

          {/* Mobile Line Items Stack */}
          <div className="mt-5 space-y-3 sm:hidden">
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-start justify-between gap-3 border-b border-[#D8BEB3]/50 pb-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#292321]">{item.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#A18D80]">
                    {item.brandName} · {item.quantity} × {formatMnt(item.unitPrice)}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-[#292321]">
                  {formatMnt(item.lineTotal)}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop Line Items Table */}
          <div className="mt-6 hidden sm:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#D8BEB3] text-[10px] uppercase tracking-[0.2em] text-[#A18D80]">
                  <th className="py-3">Бүтээгдэхүүн</th>
                  <th className="py-3 text-right">Нэгж үнэ</th>
                  <th className="py-3 text-right">Тоо</th>
                  <th className="py-3 text-right">Нийт</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8BEB3]/50">
                {order.items.map((item) => (
                  <tr key={item.productId}>
                    <td className="py-3.5">
                      <p className="font-medium text-[#292321]">{item.name}</p>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#A18D80]">
                        {item.brandName}
                      </p>
                    </td>
                    <td className="py-3.5 text-right text-[#292321]/80">
                      {formatMnt(item.unitPrice)}
                    </td>
                    <td className="py-3.5 text-right">{item.quantity}</td>
                    <td className="py-3.5 text-right font-semibold text-[#292321]">
                      {formatMnt(item.lineTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="w-full max-w-xs space-y-2 border-t border-[#D8BEB3] pt-4 text-sm">
              <div className="flex justify-between text-[#292321]/80">
                <span>Бүтээгдэхүүний дүн</span>
                <span>{formatMnt(order.subtotalMnt)}</span>
              </div>
              <div className="flex justify-between text-[#292321]/80">
                <span>Хүргэлтийн төлбөр</span>
                <span>{order.deliveryFeeMnt === 0 ? "0₮" : formatMnt(order.deliveryFeeMnt)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#D8BEB3]/70 text-base font-semibold text-[#542B35]">
                <span>Нийт дүн</span>
                <span>{formatMnt(order.totalMnt)}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="no-print flex flex-wrap justify-between gap-4">
          <Link
            href="/orders"
            className="border border-[#292321]/40 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#292321] hover:border-[#542B35] hover:text-[#542B35]"
          >
            ← Бүх захиалгууд
          </Link>
          <Link
            href="/shop"
            className="bg-[#542B35] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F6F0E7] hover:bg-[#292321]"
          >
            Худалдан авалт үргэлжлүүлэх
          </Link>
        </div>
      </div>
    </div>
  );
}
