import React from "react";
import FutaDeclutterHub from "@/components/FutaDeclutterHub";
import { Signal, Wifi, Battery } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-[#0b0f14] flex flex-col lg:flex-row items-center justify-center lg:justify-start lg:pl-16 xl:pl-24 p-4 sm:p-8 font-sans antialiased select-none gap-6">
      {/* Mobile Phone Mockup Shell */}
      <div className="relative w-full max-w-[368px] h-[775px] bg-[#22272e] rounded-[52px] p-[10px] shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_0_2px_rgba(255,255,255,0.12)] border border-[#3b434f]/60 flex flex-col shrink-0">
        {/* Phone Frame Buttons */}
        <div className="absolute -left-[13px] top-[110px] w-[3px] h-[32px] bg-[#3b434f] rounded-l-sm" />
        <div className="absolute -left-[13px] top-[152px] w-[3px] h-[48px] bg-[#3b434f] rounded-l-sm" />
        <div className="absolute -left-[13px] top-[210px] w-[3px] h-[48px] bg-[#3b434f] rounded-l-sm" />
        <div className="absolute -right-[13px] top-[160px] w-[3px] h-[64px] bg-[#3b434f] rounded-r-sm" />

        {/* Screen Display Area */}
        <div className="relative w-full h-full bg-[#F7F8FC] rounded-[42px] overflow-hidden flex flex-col justify-between border border-black/5">
          {/* Top Status Bar */}
          <div className="w-full flex items-center justify-between px-6 pt-3 pb-1 shrink-0 z-30">
            <span className="text-[13px] font-bold text-[#111827] tracking-tight">
              9:41
            </span>
            <div className="flex items-center gap-1.5 text-[#111827]">
              <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
              <Battery className="w-4 h-4 stroke-[2.2]" />
            </div>
          </div>

          {/* FUTA Declutter Hub */}
          <FutaDeclutterHub />

          {/* Bottom Home Indicator Bar */}
          <div className="w-28 h-1 bg-black/25 rounded-full mx-auto my-1.5 shrink-0" />
        </div>
      </div>

      {/* Side Quick Links */}
      <div className="flex flex-col gap-2.5 text-white/80 text-xs">
        <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
          Navigation:
        </span>
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 transition-all text-left"
          >
            ← Back to Home / Mockup Dashboard
          </Link>
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 max-w-xs text-[11px] text-white/60 leading-relaxed">
            <span className="text-white font-bold block mb-1">🎒 FUTA Campus Corridor</span>
            Buy and sell student declutter with technician testing, Keke delivery dispatch, and safe escrow protection across South Gate, North Gate & Aule.
          </div>
        </div>
      </div>
    </div>
  );
}

