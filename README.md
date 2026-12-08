# PT. AUBE TERA INDONESIA — Corporate Website & AUBE AI

Website resmi **PT. AUBE TERA INDONESIA** (*IT Solution & Software Development Partner*), dibangun dengan React, Vite, Tailwind CSS v4, Three.js, Framer Motion, dan integrasi **AUBE AI** (Google Gemini / Supabase Edge Function).

---

## Struktur Proyek

```text
├── public/                 # Aset publik, favicon, og-image.jpg, robots.txt, sitemap.xml, llms.txt, site.webmanifest
├── src/
│   ├── components/         # Navbar, Footer, Modals, ThreeGlobe, komponen AUBE AI
│   ├── config/             # Konfigurasi data perusahaan terpusat (company.js)
│   ├── context/            # ThemeContext (Dark/Light) & LanguageContext (id, en, vi, ja)
│   ├── data/               # Data layanan, portofolio, teknologi, proses, testimoni, FAQ
│   ├── i18n/               # Kamus multibahasa (ID, EN, VI, JA)
│   ├── lib/                # Inisialisasi Supabase client
│   ├── sections/           # Seluruh section halaman utama
│   └── services/           # Integrasi AI (aiService.js) & leads (leadService.js)
├── supabase/
│   ├── functions/aube-ai/  # Supabase Edge Function untuk AUBE AI
│   └── migrations/         # Skema SQL database Supabase
├── index.html              # Entry HTML + SEO meta tags, Open Graph, Twitter Card & JSON-LD
└── vercel.json             # Konfigurasi rewrite SPA & security headers Vercel
```

---

## Persiapan & Menjalankan Secara Lokal

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Konfigurasi Environment Variables:**
   Salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
   Isi variabel berikut di `.env` (opsional jika menggunakan fallback lokal):
   - `VITE_SUPABASE_URL` — URL project Supabase Anda
   - `VITE_SUPABASE_PUBLISHABLE_KEY` — Anon / Publishable key Supabase Anda

   > **Catatan Keamanan:** Jangan pernah menaruh `OPENAI_API_KEY` atau `GEMINI_API_KEY` rahasia di variabel `VITE_*` frontend pada production. Simpan secret API key di **Supabase Edge Function Secrets**:
   > ```bash
   > supabase secrets set GEMINI_API_KEY=...
   > supabase secrets set OPENAI_API_KEY=...
   > ```

3. **Jalankan development server:**
   ```bash
   npm run dev
   ```

4. **Lint & Build Production:**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

---

## Panduan Deploy (Vercel / Netlify / VPS)

### Deploy ke Vercel (Direkomendasikan)
1. Push repository ke GitHub/GitLab/Bitbucket (atau import folder proyek via Vercel Dashboard / `vercel`).
2. Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Tambahkan Environment Variables di Vercel Project Settings (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) jika memakai Supabase.
4. File `vercel.json` sudah menyiapkan rewrite SPA dan security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

### Deploy Supabase Backend (Opsional untuk AUBE AI & Database Leads)
1. Jalankan migrasi SQL di [supabase/migrations/20261002_aube_ai_init.sql](supabase/migrations/20261002_aube_ai_init.sql) melalui Supabase SQL Editor atau CLI (`supabase db push`).
2. Deploy Edge Function `aube-ai`:
   ```bash
   supabase functions deploy aube-ai
   ```

---

## Kelengkapan SEO yang Tersedia

- **Meta Tags & Canonical:** `<title>`, `<meta name="description">`, `<link rel="canonical">`, `geo.*` (Tangerang, Banten, Indonesia), `robots`, dan sinkronisasi bahasa dinamis (`id`, `en`, `vi`, `ja`).
- **Open Graph & Twitter Card:** Lengkap dengan `og:image` (`public/og-image.jpg` 1200×630) agar link tampil rapi saat dibagikan di WhatsApp, LinkedIn, Facebook, dan X/Twitter.
- **Structured Data (JSON-LD):** Skema `Organization`, `ProfessionalService`, `WebSite`, `WebPage`, dan `OfferCatalog` (9 layanan) di `index.html`.
- **Crawler & Discovery:** `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, dan `public/site.webmanifest`.

> **Checklist Pasca-Deploy:**
> - Pastikan domain `https://aubetera.co.id` terhubung dengan SSL/HTTPS aktif.
> - Submit `https://aubetera.co.id/sitemap.xml` ke **Google Search Console** dan **Bing Webmaster Tools**.
> - Uji rich snippets di [Google Rich Results Test](https://search.google.com/test/rich-results).
