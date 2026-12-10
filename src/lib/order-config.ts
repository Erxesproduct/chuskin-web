import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  nameEn: string;
  provider: string;
  feeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Delivery configuration aligned directly with official chuskin.mn published policy:
 * - Official partner: BOOKLO delivery
 * - Flat fee across all Ulaanbaatar zones: 6,000₮
 * - Intercity countryside bus/cargo drop-off: 6,000₮
 * - Estimated delivery: 24–72 hours for available products after full payment confirmation
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_standard",
    nameMn: "Улаанбаатар хот (BOOKLO хүргэлт)",
    nameEn: "Ulaanbaatar — BOOKLO Delivery",
    provider: "BOOKLO",
    feeMnt: 6000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас хойш 24–72 цаг",
    coverageMn: "Хүргэлтийн бүс хамаарахгүй Улаанбаатар хотын бүх дүүрэгт нэгдсэн 6,000₮ тарифаар хүргэнэ.",
    districts: [
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Хан-Уул дүүрэг",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг",
      "Налайх дүүрэг",
    ],
  },
  {
    code: "countryside_cargo",
    nameMn: "Орон нутгийн унаанд тавьж өгөх",
    nameEn: "Countryside Intercity Dispatch",
    provider: "BOOKLO + Орон нутгийн тээвэр",
    feeMnt: 6000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас хойш 24–72 цагт унаанд хүлээлгэн өгнө",
    coverageMn: "Орон нутгийн унаа, шуудангийн цэгт хүргэж өгөх үйлчилгээ 6,000₮ (орон нутгийн тээврийн зардлыг хүлээн авагч хариуцна).",
    districts: [
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Өмнөговь",
      "Дорнод",
      "Хөвсгөл",
      "Өвөрхангай",
      "Бусад аймаг, сум",
    ],
  },
  {
    code: "boutique_pickup",
    nameMn: "Очир төвөөс өөрийн биеэр авах",
    nameEn: "Ochir Center Pickup",
    provider: "CHUNIQ Boutique",
    feeMnt: 0,
    estimatedTimeMn: "Захиалга баталгаажсанаас хойш ажлын цагаар",
    coverageMn: "Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Олимпын гудамж, Очир төв.",
    districts: ["Сүхбаатар дүүрэг, 1-р хороо — Очир төв"],
  },
];

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  labelEn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    labelEn: "Pending Payment",
    descriptionMn: "Захиалга бүртгэгдсэн бөгөөд төлбөр бүрэн баталгаажихыг хүлээж байна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    labelEn: "Payment Verified",
    descriptionMn: "Төлбөр амжилттай баталгаажиж, захиалга боловсруулалтад шилжлээ.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Савлагаа бэлтгэж буй",
    labelEn: "Preparing Order",
    descriptionMn: "CHUNIQ агуулахад таны бүтээгдэхүүнийг нягт шалган савлаж байна.",
  },
  {
    code: "handed_to_booklo",
    stepIndex: 4,
    labelMn: "BOOKLO хүргэлтэд хүлээлгэн өгсөн",
    labelEn: "Handed to BOOKLO",
    descriptionMn: "Албан ёсны хүргэлтийн түнш BOOKLO delivery-д захиалга шилжлээ.",
  },
  {
    code: "in_transit",
    stepIndex: 5,
    labelMn: "Хүргэлтэд гарсан",
    labelEn: "Out for Delivery",
    descriptionMn: "Хүргэлтийн ажилтан таны заасан хаяг руу хүргэхээр замд гарлаа.",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    labelEn: "Delivered",
    descriptionMn: "Захиалга хэрэглэгчийн гарт амжилттай хүргэгдлээ.",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    labelEn: "Cancelled",
    descriptionMn: "Захиалга цуцлагдсан байна.",
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CHU-${ymd}-${rand}`;
}
