# TANISH UNIFORMS — FULL ARCHITECTURAL & TECHNICAL SPECIFICATION REPORT
**Target System:** Tanish Uniforms Heritage Web Application  
**Version:** 1.0.0 Production  
**Document Classification:** Complete Architectural, Frontend, Backend & Code Reference for AI Models & Developers  
**Creation Date:** October 2026  

---

## 1. Executive Summary & Brand Foundation

### 1.1 Business Identity
- **Company Name:** Tanish Uniforms
- **Tagline:** *"Uniforms, Tailored for Every Individual"*
- **Heritage & Year of Establishment:** 1969 (55+ continuous years of artisanal tailoring & industrial manufacturing)
- **Geographic Headquarters:** 9, Ambrose Street, Kavundampalayam, Coimbatore – 641030, Tamil Nadu, India
- **Contact Records:** +91 90929 42226 | tanishuniform@gmail.com
- **Operational Metrics:** 20,000+ Uniforms Crafted & Delivered, 50+ Institutional Partnerships

### 1.2 Core Business Verticals
1. **Educational Uniforms:** High-resilience school and collegiate uniforms.
2. **Corporate & Hospitality Attire:** Formal executive tailoring, bespoke blazers, and service wear.
3. **Healthcare & Medical Scrubs:** Antimicrobial, ergonomically stitched hospital workwear.
4. **Industrial Workwear:** High-durability factory overalls, safety coats, and uniforms.
5. **Bespoke Measurement Engine:** Individualized fitting protocols for bulk corporate cohorts.

---

## 2. Complete Technology Stack Reference

### 2.1 Core Framework & Runtime
- **Runtime Environment:** Node.js 20+ / Windows PowerShell host
- **Meta-Framework:** Next.js 16.3.5 (Turbopack engine, App Router, React Server Components enabled)
- **UI Core:** React 19.2.8 & React-DOM 19.2.8
- **Language / Typing:** TypeScript 5.x (`tsconfig.json` configured with `@/*` aliases pointing to `./src/*`)

### 2.2 Styling, Design System & Theming
- **CSS Architecture:** Tailwind CSS 4.x (`@tailwindcss/postcss`, zero-config CSS variables engine)
- **Animation Primitives:** `tw-animate-css`
- **UI Primitives:** Base UI (`@base-ui/react`), Radix/shadcn-ui (`class-variance-authority`, `cn` helper)
- **Icons:** `lucide-react` (v1.47.0)
- **Toast Notifications:** `sonner` (v2.0.8)

### 2.3 Motion, 3D Canvas & WebGL Engine
- **Framer Motion (`motion`):** v13.4.0 (Spring physics, layout animations, scroll-driven transforms)
- **GSAP:** v3.15.0 (GreenSock timeline orchestration for high-performance sequences)
- **Three.js & WebGL:** `three` (v0.186.1), `@react-three/fiber` (v9.8.0), `@react-three/drei` (v10.7.8), `ogl` (v1.0.11)
- **Vector Animations:** `lottie-react` (v3.1.2)

### 2.4 Backend, Persistence & Security
- **Database & Auth:** Supabase (`@supabase/supabase-js` v2.116.0) PostgreSQL database + Session Auth
- **Rate-Limiting & Cache:** Upstash Redis (`@upstash/redis` v1.38.4) with in-memory fallback
- **Transactional Communication:** Resend (`resend` v6.28.1)
- **Validation Engine:** Zod (`zod` v4.6.5)

---

## 3. UI/UX Architecture & Metaphorical Design System

### 3.1 Design Philosophy: The Textile Metaphor
Unlike standard corporate landing pages, the website is built around an authentic textile workshop metaphor:
1. **Stationary Fabric Canvas:** The viewport features a fixed background texture (`/new-fabric.jpg`) that behaves like an unmoving tailor's cutting board.
2. **Layered Peeling:** Sections are stacked as "cloth covers" that tear, slice, or fold backward to reveal deeper technical layers underneath.
3. **Embroidered Navigation:** The navigation bar is styled with simulated golden threads, needle traces, and tactile fabric textures.
4. **Stitch Typography:** SVG path rendering that animates letterforms as if embroidered by a sewing needle.

### 3.2 Heritage Color Palette Tokens (`globals.css`)
```css
--cream: #F5F0E8;        /* Natural unbleached cotton background */
--parchment: #EDE5D8;    /* Vintage paper/pattern cutouts */
--warm-brown: #5C3D2E;   /* Aged tailoring leather / primary text */
--dark-linen: #3A2F28;   /* Deep charcoal woven suit fabric */
--muted-maroon: #7A3B3E; /* Heritage brand accent */
--gold: #B8960C;         /* Metallic embroidery thread */
--gold-light: #D4B44A;   /* Highlighted metallic sheen */
--soft-taupe: #A89583;   /* Secondary structural borders */
```

### 3.3 Typography Hierarchy
- **Display / Heading Font:** `Playfair Display` (Serif, weights 400–900). Evokes bespoke tailoring tradition, English heritage, and luxury craftsmanship.
- **Body / Interface Font:** `Inter` (Sans-Serif, weights 300–700). High optical clarity for forms, catalogs, tables, and specs.

---

## 4. Frontend Architecture & Component Directory Map

```
src/
├── app/
│   ├── layout.tsx             # Root document, Google Font injections, Toaster & Sticky Fabric
│   ├── page.tsx               # Orchestration of the 4-phase layered journey
│   ├── globals.css            # Tailwind 4 theme, design tokens, textile utilities
│   ├── admin/
│   │   ├── page.tsx           # Supabase authenticated admin login
│   │   └── dashboard/page.tsx # Real-time inquiry pipeline, search & status updates
│   └── api/
│       └── inquiries/route.ts # Serverless rate-limited endpoint
├── sections/
│   ├── hero-section.tsx       # Landing, heritage badges, needle interactive teasers
│   ├── why-choose-section.tsx # Phase 2: Front textile cover for sector verticals
│   ├── why-choose-revealed.tsx# Phase 5: Deep-dive sector capabilities behind cloth
│   ├── our-process-section.tsx# Phase 3: Front cloth cover for 4-step craft pipeline
│   ├── process-revealed.tsx   # Phase 6: High-precision engineering & machinery revealed
│   └── contact-section.tsx    # Phase 4: Institutional quote inquiry generator & maps
├── components/
│   ├── Navigation.tsx         # Responsive embroidered header
│   ├── FullScreenMenu.tsx     # Fullscreen theatrical textile navigation overlay
│   ├── FlowingMenu.tsx        # Infinite fluid hover marquee menu
│   ├── CircularGallery.tsx    # 3D WebGL rotating cylindrical gallery
│   ├── TrueFocus.tsx          # Focus-pull interactive text glow effect
│   ├── cloth-reveal.tsx       # Interactive cloth-tearing and dragging canvas
│   ├── vertical-scroll-scissors.tsx # Scissors scroll follower tracking user journey
│   ├── stitch-heading.tsx     # Animated embroidery stroke text
│   ├── scroll-indicator.tsx   # Dynamic thread progress line
│   ├── scroll-parallax.tsx    # Multi-speed fabric depth
│   ├── scroll-reveal.tsx      # Intersection-observer entry animator
│   └── ui/                    # Accessible Shadcn UI base components
└── lib/
    ├── supabase.ts            # Public & Service-Role Supabase clients
    ├── rate-limit.ts          # Distributed Redis rate-limiter with Memory fallback
    ├── animation-variants.ts  # Standardized Framer Motion transitions
    └── use-reduced-motion.ts  # Accessibility sensor for motion-sensitive users
```

---

## 5. Detailed Code Implementation of Core Systems

### 5.1 Root Architecture (`src/app/page.tsx`)
```tsx
import { HeroSection } from "@/sections/hero-section";
import { WhyChooseSection } from "@/sections/why-choose-section";
import { OurProcessSection } from "@/sections/our-process-section";
import { ContactSection } from "@/sections/contact-section";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* PAGE 1 — Hero / Landing */}
      <HeroSection />

      {/* PAGE 2 + PAGE 5 — Sector Overview (Cloth Cover) + Detailed Sectors Behind */}
      <WhyChooseSection />

      {/* PAGE 3 + PAGE 6 — Process Overview (Cloth Cover) + Detailed Process Behind */}
      <OurProcessSection />

      {/* PAGE 4 — Contact & Front-Level Content */}
      <ContactSection />
    </main>
  );
}
```

### 5.2 Backend API & Security Layer (`src/app/api/inquiries/route.ts`)
```typescript
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { getServiceRoleClient } from '@/lib/supabase';
import { checkRateLimit } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';
const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

const inquirySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  organisation: z.string().max(150).optional(),
  phone: z.string().min(5, 'Valid phone number is required').max(30),
  service_needed: z.string().max(150).optional(),
  message: z.string().min(5, 'Message is too short').max(2000),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    
    // 1. Rate Limiting: Max 3 submissions per IP per 10 minutes
    const isAllowed = await checkRateLimit(ip, 3, 600);
    if (!isAllowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // 2. Strict Zod Schema Parsing
    const body = await req.json();
    const validatedData = inquirySchema.parse(body);

    // 3. Heuristic Anti-Spam (Block links in personal names)
    if (/(https?:\/\/[^\s]+)/g.test(validatedData.name)) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    // 4. Supabase DB Insertion via Service Role (Admin client bypassing RLS)
    const supabaseAdmin = getServiceRoleClient();
    const { data, error: dbError } = await supabaseAdmin
      .from('inquiries')
      .insert([{
        name: validatedData.name,
        organisation: validatedData.organisation,
        phone: validatedData.phone,
        service_needed: validatedData.service_needed,
        message: validatedData.message,
        ip_address: ip,
      }])
      .select('id')
      .single();

    if (dbError) throw dbError;

    // 5. Transactional Email Dispatch via Resend
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Tanish Orders <onboarding@resend.dev>',
        to: 'tanishuniform@gmail.com',
        subject: `New Inquiry from ${validatedData.name}`,
        html: `<h2>New Uniform Inquiry</h2>
               <p><strong>Name:</strong> ${validatedData.name}</p>
               <p><strong>Org:</strong> ${validatedData.organisation || 'N/A'}</p>
               <p><strong>Phone:</strong> ${validatedData.phone}</p>
               <p><strong>Service:</strong> ${validatedData.service_needed || 'N/A'}</p>
               <p><strong>Message:</strong> ${validatedData.message}</p>`,
      });
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
```

### 5.3 Distributed Caching & Rate-Limiter (`src/lib/rate-limit.ts`)
```typescript
import { Redis } from '@upstash/redis';

const memoryCache = new Map<string, { count: number; timestamp: number }>();
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

let redis: Redis | null = null;
if (redisUrl && redisToken) {
  redis = new Redis({ url: redisUrl, token: redisToken });
}

export async function checkRateLimit(
  identifier: string,
  limit: number = 3,
  windowInSec: number = 600
): Promise<boolean> {
  const key = `rate-limit:${identifier}`;

  if (redis) {
    try {
      const count = await redis.incr(key);
      if (count === 1) await redis.expire(key, windowInSec);
      return count <= limit;
    } catch (e) {
      console.error('Redis fallback triggered:', e);
    }
  }

  // Dual-layer memory fallback
  const now = Date.now();
  const entry = memoryCache.get(key);
  if (!entry || now - entry.timestamp > windowInSec * 1000) {
    memoryCache.set(key, { count: 1, timestamp: now });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}
```

### 5.4 Database Architecture (PostgreSQL Schema)
```sql
CREATE TABLE public.inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name VARCHAR(100) NOT NULL,
    organisation VARCHAR(150),
    phone VARCHAR(30) NOT NULL,
    service_needed VARCHAR(150),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
    ip_address VARCHAR(45)
);

-- Row Level Security (RLS)
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Anonymous public users can only INSERT inquiries
CREATE POLICY "Enable insert for anonymous users" 
ON public.inquiries FOR INSERT 
TO anon 
WITH CHECK (true);

-- Authenticated admins can view, search, and update records
CREATE POLICY "Enable all actions for authenticated admins" 
ON public.inquiries FOR ALL 
TO authenticated 
USING (true);
```

---

## 6. Admin Panel Architecture (`src/app/admin`)

1. **Authentication Flow:**
   - Handled via `supabase.auth.signInWithPassword({ email, password })`.
   - Client-side session guard redirects unauthenticated traffic to `/admin`.
2. **Dashboard Capabilities:**
   - Real-time tabular rendering with search filters (filtering across Client Name, Organization, Phone, and Message).
   - In-line state changes for order status: `new` (amber badge) ➔ `contacted` (blue badge) ➔ `closed` (green badge).
   - Instant optimistic UI updates synchronized with Supabase PostgreSQL.

---

## 7. AI Model Knowledge & Upgrade Directives

When using this document to prompt or instruct an AI model to upgrade this codebase, follow these technical guidelines:

1. **Framework Strictness:** Maintain **React 19 & Next.js 16 App Router** standards. Use `"use client"` directives only on leaf components requiring browser hooks.
2. **Styling Consistency:** Utilize `@theme inline` CSS custom properties (`--color-cream`, `--color-gold`, etc.) rather than hardcoded hex codes.
3. **Motion Harmony:** Combine `motion/react` with `useReducedMotion` checks to ensure accessibility compliance.
4. **Resilience Pattern:** Always implement dual-layer patterns (e.g., Upstash Redis with Memory fallback, Supabase with client-side optimistic UI) to preserve 100% uptime.
