import React from "react";
import ArtisanWalletPage from "@/components/ArtisanWalletPage";
import { Signal, Wifi, Battery } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-[#F7F8FC] lg:bg-[#0b0f14] flex flex-col lg:flex-row items-center justify-center lg:justify-start lg:pl-16 xl:pl-24 p-0 lg:p-8 font-sans antialiased select-none lg:gap-6">
      {/* Mobile Phone Mockup Shell (Desktop) / Native Edge-to-Edge (Mobile) */}
      <div className="relative w-full h-full min-h-screen lg:min-h-0 lg:max-w-[368px] lg:h-[775px] bg-[#F7F8FC] lg:bg-[#22272e] rounded-none lg:rounded-[52px] p-0 lg:p-[10px] shadow-none lg:shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_0_2px_rgba(255,255,255,0.12)] border-none lg:border lg:border-[#3b434f]/60 flex flex-col shrink-0">
        {/* Phone Frame Buttons (Desktop Only) */}
        <div className="hidden lg:block absolute -left-[13px] top-[110px] w-[3px] h-[32px] bg-[#3b434f] rounded-l-sm" />
        <div className="hidden lg:block absolute -left-[13px] top-[152px] w-[3px] h-[48px] bg-[#3b434f] rounded-l-sm" />
        <div className="hidden lg:block absolute -left-[13px] top-[210px] w-[3px] h-[48px] bg-[#3b434f] rounded-l-sm" />
        <div className="hidden lg:block absolute -right-[13px] top-[160px] w-[3px] h-[64px] bg-[#3b434f] rounded-r-sm" />

        {/* Screen Display Area */}
        <div className="relative w-full h-full min-h-screen lg:min-h-0 bg-[#F7F8FC] rounded-none lg:rounded-[42px] overflow-hidden flex flex-col justify-between border-none lg:border lg:border-black/5">
          {/* Top Status Bar (Desktop Mockup Only) */}
          <div className="hidden lg:flex w-full items-center justify-between px-6 pt-3 pb-1 shrink-0 z-30">
            <span className="text-[13px] font-bold text-[#111827] tracking-tight">
              9:41
            </span>
            <div className="flex items-center gap-1.5 text-[#111827]">
              <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
              <Battery className="w-4 h-4 stroke-[2.2]" />
            </div>
          </div>

          {/* Artisan Wallet Page */}
          <ArtisanWalletPage />

          {/* Bottom Home Indicator Bar (Desktop Mockup Only) */}
          <div className="hidden lg:block w-28 h-1 bg-black/25 rounded-full mx-auto my-1.5 shrink-0" />
        </div>
      </div>

      {/* Side Quick Links (Desktop Only) */}
      <div className="hidden lg:flex flex-col gap-2.5 text-white/80 text-xs">
        <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
          Navigation:
        </span>
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 transition-all text-left"
          >
            ← Back to Home / Mockup Canvas
          </Link>
          <Link
            href="/artisan/dashboard"
            className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 transition-all text-left"
          >
            ← Back to Artisan Dashboard
          </Link>
          <Link
            href="/artisan/quotes"
            className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 transition-all text-left"
          >
            ← View My Quotes
          </Link>
        </div>
      </div>
    </div>
  );
}
