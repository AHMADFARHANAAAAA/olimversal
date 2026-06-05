# EduOS — Olympiad Training Platform

Landing page modern, premium, dan futuristik untuk program pelatihan Olimpiade
Sains Nasional (OSN/KSN). Dibangun dengan fokus pada konversi pendaftaran siswa.

## Tech Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (class-based dark mode)
- **Framer Motion** — animasi & reveal-on-scroll
- **Lucide Icons** + custom inline brand SVGs
- **next-themes** — dark/light mode
- Font: **Inter** + **Plus Jakarta Sans** (`next/font`)

## Fitur

- Navbar sticky transparan + blur, mobile menu, dark mode toggle
- Hero dengan animated aurora background, floating elements, dashboard mockup, & statistik
- About + timeline perjalanan
- Grid 8 bidang olimpiade dengan gradient border hover
- Program/pricing cards dengan glow + featured badge
- Mentor carousel (scroll-snap)
- Achievement dengan animated counters
- Testimoni auto-sliding marquee (glassmorphism)
- FAQ accordion
- CTA penutup dengan floating particles
- Footer multi-kolom
- Scroll progress indicator, page loader, smooth scrolling
- SEO + Open Graph metadata, JSON-LD, favicon
- Responsive mobile-first, accessibility, `prefers-reduced-motion`

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # jalankan hasil build
npm run lint
```

## Struktur

```
src/
├─ app/                 # layout, page, globals.css (App Router)
├─ components/
│  ├─ ui/               # primitives: button, badge, slot
│  ├─ sections/         # hero, about, fields, programs, mentors,
│  │                    #   achievements, testimonials, faq, cta
│  └─ *.tsx             # navbar, footer, reveal, counter, theme, dll.
├─ data/                # site.ts, content.ts (semua copy & dummy data)
├─ hooks/               # use-media-query
└─ lib/                 # utils (cn)
```

Semua konten & data dummy terpusat di `src/data/` agar mudah diedit tanpa
menyentuh komponen.
