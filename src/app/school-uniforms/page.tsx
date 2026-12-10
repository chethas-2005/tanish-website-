import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Uniform Manufacturers in Coimbatore | Tanish Uniform",
  description:
    "Trusted school uniform manufacturers in Coimbatore since 1969. Custom stitching for nursery, primary, high school and college uniforms across Tamil Nadu.",
  alternates: {
    canonical: "https://tanishuniform.com/school-uniforms",
  },
  openGraph: {
    title: "School Uniform Manufacturers in Coimbatore | Tanish Uniform",
    description:
      "Custom school uniform manufacturing and stitching in Coimbatore since 1969. Call +91 90929 42226 for a quote.",
    url: "https://tanishuniform.com/school-uniforms",
    images: [{ url: "https://tanishuniform.com/og-image.jpg", width: 1200, height: 630, alt: "Tanish Uniform School Uniforms" }],
  },
};

const faqs = [
  {
    q: "What types of school uniforms do you manufacture?",
    a: "We manufacture complete school uniform sets including shirts, trousers, skirts, pinafores, tunics, house T-shirts, blazers, ties, and sports wear for nursery, primary, secondary, and higher secondary students.",
  },
  {
    q: "Can you match our school's exact fabric, check pattern, and logo?",
    a: "Yes. We source matching fabrics, custom-dyed shades, and woven or embroidered school crests so every batch remains consistent year after year.",
  },
  {
    q: "Do you supply schools outside Coimbatore?",
    a: "Yes. From our workshop in Kavundampalayam, Coimbatore, we serve schools and educational institutions across Tamil Nadu.",
  },
  {
    q: "How do we request a sample or bulk quote?",
    a: "You can call us on +91 90929 42226, email tanishuniform@gmail.com, or submit your requirements through our online contact form.",
  },
];

export default function SchoolUniformsPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6 sm:px-8 lg:px-12 text-dark-linen">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-warm-brown mb-6 flex gap-2">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span>School Uniforms</span>
        </nav>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-medium text-dark-linen mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
        >
          School Uniform Manufacturers in Coimbatore
        </h1>

        <p className="text-base sm:text-lg text-dark-linen/85 leading-relaxed mb-8">
          Since 1969, Tanish Uniform has been a trusted partner for schools, academies, and educational institutions seeking durable, comfortable, and neatly tailored school uniforms in Coimbatore and across Tamil Nadu.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-gold/30 shadow-sm">
            <Image
              src="/sectors/schools.jpg"
              alt="Custom stitched school uniforms manufactured by Tanish Uniform in Coimbatore"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="space-y-4 text-sm sm:text-base text-dark-linen/85 leading-relaxed">
            <h2
              className="text-2xl font-medium text-dark-linen"
              style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
            >
              Built for Daily School Wear
            </h2>
            <p>
              School uniforms endure daily washing, active play, and long hours in the classroom. Our production process in Kavundampalayam focuses on breathable cotton-rich and poly-cotton fabrics, reinforced seams, colorfast dyes, and accurate sizing across every age group from kindergarten to college.
            </p>
            <p>
              Whether your institution needs classic formal uniforms, house-color sportswear, or custom embroidered emblems, we handle fabric selection, sample approval, bulk stitching, and organized size-wise packing.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-[#3A2F28] transition hover:brightness-105"
                style={{ background: "linear-gradient(135deg, #B8960C, #D4B44A)" }}
              >
                Request a School Uniform Quote
              </Link>
            </div>
          </div>
        </div>

        <section className="space-y-4 text-sm sm:text-base text-dark-linen/85 leading-relaxed mb-12">
          <h2
            className="text-2xl font-medium text-dark-linen"
            style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
          >
            Our 5-Stage School Uniform Process
          </h2>
          <p>
            Every school order begins with a detailed consultation to understand your dress code, fabric preferences, student count, and academic calendar. After finalizing fabric swatches and branding options such as embroidered crests or woven badges, we prepare a physical sample for your management to inspect fit and finishing before bulk production begins.
          </p>
          <p>
            During manufacturing, each garment undergoes consistent quality checks for stitching strength, button and zipper durability, and size accuracy. Completed uniforms are sorted, packed, and delivered on schedule so parents and students experience a smooth start to the academic year.
          </p>
        </section>

        <section className="mb-12">
          <h2
            className="text-2xl font-medium text-dark-linen mb-6"
            style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((item, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-gold/25 bg-white/70">
                <h3 className="font-semibold text-dark-linen mb-1.5">{item.q}</h3>
                <p className="text-sm text-dark-linen/85 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-4 text-sm text-warm-brown">
          <Link href="/corporate-uniforms" className="underline underline-offset-4">Corporate Uniforms</Link>
          <Link href="/about" className="underline underline-offset-4">About Tanish Uniform</Link>
          <Link href="/contact" className="underline underline-offset-4">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}
