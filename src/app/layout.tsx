import type { Metadata } from 'next'
import { ReduxProvider } from '@/components/providers/ReduxProvider'
import { LenisProvider } from '@/components/providers/LenisProvider'
import './globals.css'
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Weather App',
  description: 'Weather app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body suppressHydrationWarning>
        <LenisProvider>
          <ReduxProvider>
            {children}
          </ReduxProvider>
        </LenisProvider>
      </body>
    </html>
  )
}