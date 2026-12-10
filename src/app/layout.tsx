import React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL("https://tanishuniform.com"),
  title: "Uniform Manufacturers in Coimbatore | Tanish Uniform",
  description:
    "Custom uniform manufacturing and stitching for schools, companies and organizations in Coimbatore since 1969. Call +91 90929 42226 for a quote.",
  keywords: [
    "uniform manufacturers in Coimbatore",
    "school uniform manufacturers in Coimbatore",
    "corporate uniform suppliers in Coimbatore",
    "custom uniform stitching Coimbatore",
    "uniform manufacturers in Tamil Nadu",
    "Tanish Uniform",
  ],
  alternates: {
    canonical: "https://tanishuniform.com",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Uniform Manufacturers in Coimbatore | Tanish Uniform",
    description:
      "Custom uniform manufacturing and stitching for schools, companies and organizations in Coimbatore since 1969. Call +91 90929 42226 for a quote.",
    url: "https://tanishuniform.com",
    siteName: "Tanish Uniform",
    type: "website",
    images: [
      {
        url: "https://tanishuniform.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tanish Uniform — Custom Uniform Manufacturer in Coimbatore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uniform Manufacturers in Coimbatore | Tanish Uniform",
    description:
      "Custom uniform manufacturing and stitching for schools, companies and organizations in Coimbatore since 1969. Call +91 90929 42226 for a quote.",
    images: ["https://tanishuniform.com/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": "https://tanishuniform.com/#organization",
      name: "Tanish Uniform",
      url: "https://tanishuniform.com",
      logo: "https://tanishuniform.com/logo-512.png",
      image: "https://tanishuniform.com/og-image.jpg",
      description:
        "Custom uniform manufacturing and stitching for schools, corporates and organizations in Coimbatore since 1969.",
      foundingDate: "1969",
      telephone: "+91-90929-42226",
      email: "tanishuniform@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "9, Ambrose Street, Kavundampalayam",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        postalCode: "641030",
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "19:00",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://tanishuniform.com/#website",
      url: "https://tanishuniform.com",
      name: "Tanish Uniform",
      publisher: {
        "@id": "https://tanishuniform.com/#organization",
      },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col relative text-foreground">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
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
