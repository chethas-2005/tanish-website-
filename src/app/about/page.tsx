import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Tanish Uniform | Uniform Manufacturers in Coimbatore Since 1969",
  description:
    "Established in 1969 in Coimbatore, Tamil Nadu, Tanish Uniform specializes in custom uniform manufacturing and stitching for schools, corporates and organizations.",
  alternates: {
    canonical: "https://tanishuniform.com/about",
  },
  openGraph: {
    title: "About Tanish Uniform | Est. 1969 in Coimbatore",
    description:
      "Over 55 years of custom uniform manufacturing and stitching in Coimbatore, Tamil Nadu.",
    url: "https://tanishuniform.com/about",
    images: [{ url: "https://tanishuniform.com/og-image.jpg", width: 1200, height: 630, alt: "Tanish Uniform Heritage" }],
  },
};

const faqs = [
  {
    q: "When was Tanish Uniform established?",
    a: "Tanish Uniform was established in 1969 in Coimbatore, Tamil Nadu, and has been serving institutions for over 55 years.",
  },
  {
    q: "Who do you manufacture uniforms for?",
    a: "We serve schools, colleges, corporate offices, healthcare institutions, hospitality teams, industrial facilities, and government organizations.",
  },
  {
    q: "Can we visit your workshop in Coimbatore?",
    a: "Yes. Visit us at 9, Ambrose Street, Kavundampalayam, Coimbatore – 641030, Tamil Nadu. We are open Monday to Saturday, 9:00 AM to 7:00 PM, and Sunday by appointment.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6 sm:px-8 lg:px-12 text-dark-linen">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-warm-brown mb-6 flex gap-2">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span>About</span>
        </nav>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-medium text-dark-linen mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
        >
          About Tanish Uniform — Tailoring Trust Since 1969
        </h1>

        <p className="text-base sm:text-lg text-dark-linen/85 leading-relaxed mb-8">
          Founded in 1969 in Coimbatore, Tamil Nadu, Tanish Uniform is a heritage uniform manufacturing and custom stitching company dedicated to helping organizations wear their identity with confidence.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-gold/30 shadow-sm">
            <Image
              src="/sectors/industrial.jpg"
              alt="Custom uniform stitching and quality manufacturing at Tanish Uniform Coimbatore"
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
              Over 55 Years of Craftsmanship
            </h2>
            <p>
              For more than five decades, we have worked with schools, corporate offices, hospitals, factories, hospitality venues, and public institutions across Coimbatore and Tamil Nadu. Our reputation is built on consistent stitching, honest fabric guidance, and dependable delivery.
            </p>
            <p>
              Every organization has its own requirements. Whether you need breathable school shirts, crisp corporate attire, or heavy-duty industrial workwear, we tailor each order to your people, purpose, and budget.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-[#3A2F28] transition hover:brightness-105"
                style={{ background: "linear-gradient(135deg, #B8960C, #D4B44A)" }}
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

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
          <Link href="/school-uniforms" className="underline underline-offset-4">School Uniforms</Link>
          <Link href="/corporate-uniforms" className="underline underline-offset-4">Corporate Uniforms</Link>
          <Link href="/contact" className="underline underline-offset-4">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}
