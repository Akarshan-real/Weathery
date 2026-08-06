import Header from "@/components/own/Header";
import Footer from "@/components/own/Footer";
import Link from "next/link";
import { ArrowLeft, Shield, Globe } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | WeatherApp",
  description: "Privacy Policy and data protection details for WeatherApp.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans antialiased selection:bg-[#1c69d4] selection:text-white flex flex-col justify-between">
      <div>
        <Header />

        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Back Navigation */}
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#1c69d4] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </Link>

          {/* Title Header */}
          <div className="flex items-center space-x-3 mb-3">
            <Shield className="w-6 h-6 text-[#1c69d4]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#1c69d4]">
              Legal & Privacy
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-500 mb-10 font-mono">
            Last Updated: August 2026
          </p>

          {/* Content Sections */}
          <div className="space-y-8">
            <section className="bg-[#1a1a1a] p-6 border border-[#262626]">
              <h2 className="text-base font-bold uppercase tracking-wide text-white mb-3">
                1. Overview & Scope
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed font-light mb-3">
                WeatherApp provides real-time weather diagnostics and interactive map visualization. We respect your privacy and are committed to protecting your personal information.
              </p>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                This Privacy Policy outlines how your data is handled when using our weather application.
              </p>
            </section>

            <section className="bg-[#1a1a1a] p-6 border border-[#262626]">
              <h2 className="text-base font-bold uppercase tracking-wide text-white mb-3">
                2. Location & Telemetry Data
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed font-light mb-3">
                When you click "Use Current Location", your browser coordinates (latitude and longitude) are sent directly to fetch local weather telemetry.
              </p>
              <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 font-light">
                <li>Your coordinates are used strictly on-demand to display weather data.</li>
                <li>Search history is saved locally in your browser cache.</li>
                <li>You can clear your cached search history anytime directly from the dashboard.</li>
              </ul>
            </section>

            <section className="bg-[#1a1a1a] p-6 border border-[#262626]">
              <h2 className="text-base font-bold uppercase tracking-wide text-white mb-3">
                3. Third-Party Services
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed font-light">
                We use Mapbox geocoding services for search suggestions and location autocomplete. Search queries send anonymized text strings to resolve coordinates. No personal identity information is attached.
              </p>
            </section>

            <section className="bg-[#1a1a1a] p-6 border border-[#262626]">
              <h2 className="text-base font-bold uppercase tracking-wide text-white mb-3">
                4. Support & Development
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed font-light mb-4">
                For technical inquiries, system architecture documentation, or development portfolio details, visit the official developer portal.
              </p>
              <a
                href="https://akarshan.me"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-[#1c69d4] hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Developer Portfolio ↗</span>
              </a>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
