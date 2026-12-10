"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Home, ShoppingBag, Sparkles, Store } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, hydrated, setCartDrawerOpen } = useStore();

  // Hide on Product Detail Pages (which have their own sticky Add-to-Bag bar) and Checkout
  if (pathname.startsWith("/products/") || pathname.startsWith("/checkout")) {
    return null;
  }

  const navItems = [
    { href: "/", label: "Нүүр", icon: Home, match: pathname === "/" },
    { href: "/shop", label: "Дэлгүүр", icon: Store, match: pathname.startsWith("/shop") },
    { href: "/chuniq", label: "CHUNIQ", icon: Sparkles, match: pathname.startsWith("/chuniq") },
    {
      href: "/skincare-guide",
      label: "Хөтөч",
      icon: Compass,
      match: pathname.startsWith("/skincare-guide"),
    },
  ];

  return (
    <nav
      aria-label="Гар утасны доод цэс"
      className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#D8BEB3]/90 bg-[#FAF7F2]/95 backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-15">
        {navItems.map(({ href, label, icon: Icon, match }) => (
          <Link
            key={href}
            href={href}
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
              match ? "text-[#542B35]" : "text-[#A18D80] hover:text-[#292321]"
            }`}
          >
            {match && (
              <span className="absolute top-0 inset-x-4 h-[2px] bg-[#C5A46D]" />
            )}
            <Icon className="h-[18px] w-[18px]" strokeWidth={match ? 2 : 1.6} />
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
          </Link>
        ))}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 text-[#292321] hover:text-[#542B35]"
        >
          <span className="relative">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.7} />
            {hydrated && cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center bg-[#542B35] px-1 text-[9px] font-semibold text-[#F6F0E7]">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-medium tracking-wide">Сагс</span>
        </button>
      </div>
    </nav>
  );
}
