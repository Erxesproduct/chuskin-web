"use client";

import React from "react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-6 right-6 z-50 flex items-center gap-3 border border-[#C5A46D]/60 bg-[#292321] px-5 py-3.5 text-xs tracking-wide text-[#F6F0E7] shadow-2xl"
    >
      <span className="flex h-5 w-5 items-center justify-center border border-[#C5A46D] text-[#C5A46D]">
        <Check className="h-3 w-3" />
      </span>
      <span>{toastMessage}</span>
    </div>
  );
}
