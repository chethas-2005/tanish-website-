import type { Metadata } from "next";
import { ContactSection } from "@/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact Tanish Uniform | Uniform Manufacturers in Coimbatore",
  description:
    "Contact Tanish Uniform at 9, Ambrose Street, Kavundampalayam, Coimbatore 641030. Call +91 90929 42226 or email tanishuniform@gmail.com for custom uniform quotes.",
  alternates: {
    canonical: "https://tanishuniform.com/contact",
  },
  openGraph: {
    title: "Contact Tanish Uniform | Coimbatore",
    description:
      "Request a custom uniform quote from Tanish Uniform in Coimbatore. Call +91 90929 42226.",
    url: "https://tanishuniform.com/contact",
    images: [{ url: "https://tanishuniform.com/og-image.jpg", width: 1200, height: 630, alt: "Contact Tanish Uniform" }],
  },
};

export default function ContactPage() {
  return (
    <main className="pt-16">
      <h1 className="sr-only">Contact Tanish Uniform — Custom Uniform Stitching in Coimbatore</h1>
      <ContactSection />
    </main>
  );
}
