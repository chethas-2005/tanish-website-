import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Corporate Uniform Suppliers in Coimbatore | Tanish Uniform",
  description:
    "Corporate uniform suppliers in Coimbatore since 1969. Custom stitched office shirts, blazers, hospitality and industrial workwear across Tamil Nadu.",
  alternates: {
    canonical: "https://tanishuniform.com/corporate-uniforms",
  },
  openGraph: {
    title: "Corporate Uniform Suppliers in Coimbatore | Tanish Uniform",
    description:
      "Custom corporate uniform manufacturing and stitching in Coimbatore since 1969. Call +91 90929 42226 for a quote.",
    url: "https://tanishuniform.com/corporate-uniforms",
    images: [{ url: "https://tanishuniform.com/og-image.jpg", width: 1200, height: 630, alt: "Tanish Uniform Corporate Uniforms" }],
  },
};

const faqs = [
  {
    q: "What corporate and organizational uniforms do you stitch?",
    a: "We manufacture formal office shirts, trousers, blazers, polo T-shirts, hospitality attire, healthcare scrubs, and industrial workwear tailored to your brand colors.",
  },
  {
    q: "Do you offer custom logo embroidery on corporate uniforms?",
    a: "Yes. We provide crisp, durable embroidery and branding options so your company logo stands out cleanly on shirts, coats, and workwear.",
  },
  {
    q: "Can we order a sample before confirming bulk production?",
    a: "Yes. Reviewing a physical sample for fabric feel, fit, and branding placement is a standard step in our process before bulk stitching starts.",
  },
  {
    q: "Where is Tanish Uniform located?",
    a: "We are located at 9, Ambrose Street, Kavundampalayam, Coimbatore – 641030, Tamil Nadu, open Monday to Saturday from 9:00 AM to 7:00 PM.",
  },
];

export default function CorporateUniformsPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6 sm:px-8 lg:px-12 text-dark-linen">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-warm-brown mb-6 flex gap-2">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span>Corporate Uniforms</span>
        </nav>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-medium text-dark-linen mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
        >
          Corporate Uniform Suppliers in Coimbatore
        </h1>

        <p className="text-base sm:text-lg text-dark-linen/85 leading-relaxed mb-8">
          Your team&apos;s appearance reflects your organization&apos;s professionalism. Since 1969, Tanish Uniform has partnered with businesses, offices, hospitality teams, and industrial organizations across Coimbatore and Tamil Nadu to deliver custom-stitched corporate uniforms.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-gold/30 shadow-sm">
            <Image
              src="/sectors/corporate.jpg"
              alt="Custom corporate uniforms and formal office attire by Tanish Uniform Coimbatore"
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
              Tailored to Your Brand Identity
            </h2>
            <p>
              From crisp formal shirts and tailored trousers to branded polo tees, front-desk attire, and heavy-duty industrial workwear, we help organizations dress their teams with confidence and consistency.
            </p>
            <p>
              We work closely with your procurement or HR team to select breathable, wrinkle-resistant fabrics suited to your work environment, match your corporate color palette, and apply clean logo embroidery.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-[#3A2F28] transition hover:brightness-105"
                style={{ background: "linear-gradient(135deg, #B8960C, #D4B44A)" }}
              >
                Request a Corporate Quote
              </Link>
            </div>
          </div>
        </div>

        <section className="space-y-4 text-sm sm:text-base text-dark-linen/85 leading-relaxed mb-12">
          <h2
            className="text-2xl font-medium text-dark-linen"
            style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif' }}
          >
            Consistent Sizing, Stitching &amp; Delivery
          </h2>
          <p>
            Every corporate uniform order follows our structured five-stage workflow: requirement consultation, fabric and branding selection, physical sample approval, precision bulk stitching, and organized delivery. This ensures repeatable quality for both initial rollouts and ongoing new-hire reorders.
          </p>
          <p>
            Whether you are outfitting a 20-person office or a multi-department facility across Tamil Nadu, our Coimbatore workshop is equipped to deliver reliable turnaround times without compromising on fit or finish.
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
          <Link href="/school-uniforms" className="underline underline-offset-4">School Uniforms</Link>
          <Link href="/about" className="underline underline-offset-4">About Tanish Uniform</Link>
          <Link href="/contact" className="underline underline-offset-4">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}
