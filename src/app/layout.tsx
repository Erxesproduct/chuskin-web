import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreProvider } from "@/lib/store-context";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#292321",
};

export const metadata: Metadata = {
  title: {
    default: "CHUNIQ — The Art of Skincare | Монголын байгалийн онцлог. Японы гоо сайхны технологи.",
    template: "%s | CHUNIQ",
  },
  description:
    "Монгол гүүний эхэсийн онцлог найрлагыг Японы гоо сайхны үйлдвэрлэлийн технологитой хослуулсан CHUNIQ арьс арчилгааны албан ёсны онлайн дэлгүүр. CHUNIQ, LUNAS, VIEVIC, SHANGPREE.",
  openGraph: {
    title: "CHUNIQ — The Art of Skincare",
    description:
      "Монголын байгалийн онцлог. Японы гоо сайхны технологи. Your Skin. Your Signature.",
    type: "website",
    locale: "mn_MN",
    siteName: "CHUNIQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-[#F6F0E7] text-[#292321] antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
