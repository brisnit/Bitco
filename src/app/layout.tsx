import { Archivo, Inter, Roboto_Mono } from "next/font/google";
import * as React from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { RevealObserver, revealBootScript } from "@/components/ui/reveal-observer";
import {
  JsonLd,
  defaultMetadata,
  localBusinessJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

// Archivo is the approved backdrop typeface. The width axis gives the
// semi-condensed engineered display cut without a second family.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono-stack",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata = defaultMetadata;

export const viewport = {
  themeColor: "#101722",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${inter.variable} ${robotoMono.variable} h-full`}
      // The boot script adds `reveal-ready` before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-warm-white">
        <a
          href="#main"
          className="sr-only-focusable absolute left-4 top-4 z-100 rounded-sm bg-orange px-4 py-3 font-display text-sm font-bold text-ink"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1 pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <RevealObserver />
        <JsonLd
          data={[organizationJsonLd(), localBusinessJsonLd(), websiteJsonLd()]}
        />
      </body>
    </html>
  );
}
