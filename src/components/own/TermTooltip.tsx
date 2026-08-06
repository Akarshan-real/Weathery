"use client";

import React from "react";
import { TELEMETRY_GLOSSARY } from "@/data/telemetryGlossary";
import { HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface TermTooltipProps {
  termKey?: keyof typeof TELEMETRY_GLOSSARY;
  customTitle?: string;
  customDefinition?: string;
  children?: React.ReactNode;
  showIcon?: boolean;
}

export default function TermTooltip({
  termKey,
  customTitle,
  customDefinition,
  children,
  showIcon = true,
}: TermTooltipProps) {
  const term = termKey ? TELEMETRY_GLOSSARY[termKey] : null;
  const title = customTitle || term?.title || "";
  const definition = customDefinition || term?.definition || "";

  if (!title && !definition) return <>{children}</>;

  return (
    <TooltipProvider delay={100}>
      <Tooltip>
        <TooltipTrigger className="inline-flex items-center space-x-1 cursor-help group/tooltip outline-none border-none bg-transparent p-0 text-left">
          <span>{children}</span>
          {showIcon && (
            <HelpCircle className="w-3 h-3 text-[#7e7e7e] group-hover/tooltip:text-[#1c69d4] transition-colors shrink-0" />
          )}
        </TooltipTrigger>
        <TooltipContent
          side="top"
          className="bg-[#0d0d0d] border border-[#3c3c3c] border-l-2 border-l-[#1c69d4] text-white p-3 rounded-none max-w-64 shadow-[0_0_20px_rgba(0,0,0,0.8)] z-[9999]"
        >
          <div className="flex flex-col space-y-1 font-sans">
            <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#1c69d4]">
              {title}
            </span>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              {definition}
            </p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
