# Olimversal — Belajar Olimpiade Jadi Menyenangkan

Landing page untuk platform pelatihan Olimpiade Sains Nasional (OSN/KSN).
Desain **hangat & ramah**: latar krem/kertas, aksen terracotta + sage hijau,
kartu lembut membulat, perpaduan serif (Fraunces) + sans (Plus Jakarta Sans).
Sengaja dijauhkan dari look gradient-glass yang generik.

## Tech Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (class-based dark mode, design token warm)
- **Framer Motion** — animasi & reveal-on-scroll
- **Lucide Icons** + custom inline brand SVGs
- **next-themes** — dark/light mode (default terang)
- Font: **Fraunces** (display) + **Plus Jakarta Sans** (body) via `next/font`

## Bahasa Desain

- Palet: krem `#faf5ec` · tinta `#2a2419` · terracotta `#c2603c` · sage `#5f8a6b` · emas `#e0a53c`
- Highlighter "tulis tangan" pada kata kunci (`.highlight`)
- Kartu lembut `card-soft` (bukan glassmorphism), sudut membulat besar
- Tekstur titik halus (`bg-dots`) sebagai pengganti aurora/blob

## Bagian Halaman

Navbar · Hero · Tentang + timeline · Bidang Olimpiade · Program · Mentor
(carousel) · Prestasi (counter) · Testimoni (grid masonry) · FAQ · CTA · Footer.
Plus: scroll progress, page loader, reveal-on-scroll, dark/light, SEO + Open
Graph, JSON-LD, favicon, responsive mobile-first, `prefers-reduced-motion`.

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
│  ├─ ui/               # button, badge, slot
│  ├─ sections/         # hero, about, fields, programs, mentors,
│  │                    #   achievements, testimonials, faq, cta
│  └─ *.tsx             # navbar, footer, logo, reveal, counter, dll.
├─ data/                # site.ts, content.ts (semua copy & dummy data)
├─ hooks/               # use-media-query
└─ lib/                 # utils (cn), tone (peta warna hangat)
```

Semua konten & data dummy terpusat di `src/data/`. Catatan: folder proyek masih
bernama `eduos/` (path repo) — branding aplikasi sepenuhnya **Olimversal**.
