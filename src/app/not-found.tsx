"use client";

import Link from "next/link";
import Header from "@/components/own/Header";
import Footer from "@/components/own/Footer";
import { AlertTriangle, ArrowLeft, Radio } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased flex flex-col justify-between selection:bg-[#1c69d4] selection:text-white">
      <Header />

      <main className="max-w-3xl mx-auto px-6 py-20 flex-1 flex flex-col items-center justify-center text-center">
        {/* Error Status Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#1a1a1a] border border-[#3c3c3c] text-xs font-bold uppercase tracking-[2px] text-[#1c69d4] mb-6">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>STATUS 404 // SIGNAL LOST</span>
        </div>

        {/* Big Glitch Display Headline */}
        <h1 className="text-6xl md:text-8xl font-extrabold uppercase tracking-tight text-white mb-4">
          404 <span className="text-[#1c69d4]">//</span> UNMAPPED
        </h1>

        <p className="text-sm md:text-base text-gray-400 max-w-lg mb-8 leading-relaxed">
          The requested meteorological routing path or geographic telemetry target does not exist within the active spatial grid.
        </p>

        {/* System Coordinates Box */}
        <div className="w-full bg-[#0d0d0d] p-4 border border-[#262626] border-l-2 border-l-[#1c69d4] mb-10 text-left font-mono text-xs text-gray-400 space-y-1">
          <div className="flex items-center justify-between text-gray-500 uppercase">
            <span>GRID TELEMETRY LOG</span>
            <Radio className="w-3.5 h-3.5 text-[#1c69d4] animate-pulse" />
          </div>
          <div className="text-white font-bold">ERR_TARGET_NOT_FOUND</div>
          <div className="text-[11px] text-gray-500">LAT: --.----° N | LON: --.----° E | STATUS: DISCONNECTED</div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/"
            className="flex items-center space-x-2 px-6 py-3 bg-[#1c69d4] text-white font-bold text-xs uppercase tracking-[1.5px] border border-[#1c69d4] hover:bg-[#257bf3] transition-all shadow-[0_0_15px_rgba(28,105,212,0.4)] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO DASHBOARD</span>
          </Link>

          <Link
            href="/privacy"
            className="px-6 py-3 bg-[#0d0d0d] text-gray-300 font-bold text-xs uppercase tracking-[1.5px] border border-[#3c3c3c] hover:text-white hover:border-white transition-all cursor-pointer"
          >
            PRIVACY & LEGAL
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
