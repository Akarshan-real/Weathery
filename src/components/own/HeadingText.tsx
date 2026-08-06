import Link from "next/link";

export default function HeadingText() {
  return (
    <Link href="/" className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group">
      <span className="text-lg sm:text-xl font-bold tracking-widest uppercase text-white group-hover:text-[#1c69d4] transition-colors">
        Weathery
      </span>
      <span className="text-[10px] sm:text-xs text-[#7e7e7e] tracking-widest uppercase border-l border-[#3c3c3c] pl-2 sm:pl-3 hidden sm:inline-block">
        Precision Telemetry
      </span>
    </Link>
  );
}