import React from "react";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanish — Uniforms, Tailored for Every Individual | Est. 1969",
  description:
    "Tanish is a heritage uniform manufacturing & custom stitching company based in Coimbatore, Tamil Nadu. Established in 1969, we craft premium uniforms tailored for every individual.",
  keywords: [
    "uniforms",
    "custom stitching",
    "Coimbatore",
    "Tamil Nadu",
    "uniform manufacturer",
    "tailored uniforms",
    "Tanish",
  ],
  openGraph: {
    title: "Tanish — Uniforms, Tailored for Every Individual",
    description:
      "Heritage uniform manufacturing & custom stitching since 1969, Coimbatore.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Lora:ital,wght@0,400..700;1,400..700&family=Montserrat:wght@300;400;500;600&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
        {/* Preload hero decorative ornaments */}
        <link rel="preload" as="image" href="/hero-ornament-left.webp" type="image/webp" />
        <link rel="preload" as="image" href="/hero-ornament-right.webp" type="image/webp" />
      </head>
      <body className="min-h-full flex flex-col relative text-foreground">
        {/* Fixed stick-form background: uniform and stationary across all views */}
        <div
          className="fixed inset-0 -z-50 pointer-events-none w-screen h-screen"
          style={{
            backgroundImage: "url('/new-fabric.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
          aria-hidden="true"
        />
        
        {/* Pinned PillNav header */}
        <SiteHeader />
        
        {children}
        <Toaster />
      </body>
    </html>
  );
}
