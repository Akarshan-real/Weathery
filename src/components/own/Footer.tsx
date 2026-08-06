"use client";

import Link from "next/link";
import { ExternalLink, Shield, FileText, CloudSun, Server } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0d0d0d] text-gray-400 border-t border-[#262626] mt-16 font-sans">
      {/* Sleek Gradient Accent Line */}
      <div className="w-full h-0.5 bg-gradient-to-r from-[#1c69d4] via-blue-500 to-indigo-600" />

      <div className="max-w-360 mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[#262626]">
          {/* Column 1: App Overview */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center space-x-2 text-white">
              <CloudSun className="w-5 h-5 text-[#1c69d4]" />
              <span className="font-bold text-base tracking-wide uppercase">
                WeatherApp
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Real-time weather telemetry, interactive spatial map diagnostics, hourly forecasts, and air quality metrics.
            </p>
          </div>

          {/* Column 2: Navigation & Legal */}
          <div className="flex flex-col space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              Navigation & Legal
            </h4>
            <div className="flex flex-col space-y-2 text-xs font-light">
              <Link href="/" className="hover:text-white transition-colors duration-200">
                Weather Dashboard
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors duration-200 flex items-center space-x-1.5">
                <Shield className="w-3 h-3 text-[#1c69d4]" />
                <span>Privacy Policy</span>
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors duration-200 flex items-center space-x-1.5">
                <FileText className="w-3 h-3 text-[#1c69d4]" />
                <span>Terms & Conditions</span>
              </Link>
            </div>
          </div>

          {/* Column 3: System Architecture & Official Site */}
          <div className="flex flex-col space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              System Architecture
            </h4>
            <p className="text-xs text-gray-400 font-light">
              Powered by Mapbox Spatial Console & Open Meteorological Telemetry.
            </p>
            <a
              href="https://akarshan.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#1a1a1a] border border-[#3c3c3c] hover:border-[#1c69d4] hover:bg-[#262626] text-white text-xs font-semibold tracking-wide transition-all duration-200 w-fit group"
            >
              <Server className="w-3.5 h-3.5 text-[#1c69d4]" />
              <span>Developer Portfolio</span>
              <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-light gap-3">
          <div>
            © {new Date().getFullYear()} WeatherApp. All rights reserved.
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">
              Privacy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">
              Terms
            </Link>
            <span>•</span>
            <a
              href="https://akarshan.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1c69d4] hover:text-white transition-colors font-medium"
            >
              Developer Portfolio ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
