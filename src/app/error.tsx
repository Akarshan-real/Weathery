"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to telemetry reporting
    console.error("System Telemetry Error:", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-black text-white font-sans antialiased flex flex-col justify-between selection:bg-[#1c69d4] selection:text-white">
      {/* Top Accent Line */}
      <div className="h-[3px] w-full bg-[#e22718]" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="border border-[#3c3c3c] bg-[#1a1a1a] p-12 max-w-lg w-full rounded-none relative">
          {/* Red accent pin for critical error */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#e22718]" />

          <div className="text-[11px] font-bold uppercase tracking-[2px] text-[#e22718] mb-4">
            SYSTEM CRITICAL // FAULT DETECTED
          </div>

          <h1 className="text-3xl font-bold uppercase tracking-tight text-white mb-3">
            TELEMETRY PIPELINE CRASHED
          </h1>

          <p className="text-xs text-[#7e7e7e] uppercase tracking-wider mb-6 max-w-sm mx-auto font-light leading-relaxed">
            A telemetry system process has encountered an unhandled exception.
          </p>

          {/* Collapsible/Boxed raw error info */}
          <div className="bg-black border border-[#262626] p-4 text-left font-mono text-[10px] text-gray-400 mb-8 rounded-none overflow-x-auto max-h-24 select-text">
            <span className="text-[#e22718]">ERROR:</span> {error.message || "Unknown system fault."}
            {error.digest && (
              <div className="mt-1 text-gray-600">DIGEST: {error.digest}</div>
            )}
          </div>

          <button
            onClick={reset}
            className="h-12 px-8 bg-white text-black text-xs font-bold uppercase tracking-[1.5px] hover:bg-[#e6e6e6] active:bg-[#bbbbbb] transition-colors rounded-none cursor-pointer"
          >
            RETRY SYSTEM TELEMETRY
          </button>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="border-t border-[#262626] py-6 text-center bg-black">
        <span className="text-[10px] uppercase tracking-[1.5px] text-[#7e7e7e]">
          WEATHER TELEMETRY SYSTEM
        </span>
      </footer>
    </main>
  );
}
