# Portofolio Pribadi

Website portofolio pribadi satu halaman dengan dua bahasa (Indonesia & Inggris), dibangun dengan **Astro 7**, **Tailwind CSS v4**, dan **TypeScript**. Desain gelap modern dengan aksen neon.

## ✨ Fitur

- **Bilingual** — `/` (Indonesia) dan `/en/` (Inggris) dengan tombol switch bahasa.
- **Section lengkap** — Hero, Tentang, Proyek, Keahlian, Pengalaman & Pendidikan, Kontak.
- **Dark modern** — gradient neon cyan→violet, glass card, grid dekoratif.
- **Animasi halus** — reveal on scroll, floating chips, hover effects.
- **Aksesibel** — semantic HTML, skip link, focus ring, `prefers-reduced-motion`.
- **SEO-ready** — meta tags, Open Graph, Twitter Card, hreflang, canonical.
- **Konten terpusat** — semua data ada di `src/data/`, mudah diedit.
- **Tanpa backend** — kontak via `mailto:` + sosial media, siap deploy statis.

## 🚀 Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321
```

> **Windows + PowerShell:** jika muncul error `npm.ps1 cannot be loaded`, gunakan `npm.cmd`
> (mis. `npm.cmd run dev`) atau izinkan script dengan
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

Perintah lain:

```bash
npm run build     # build ke folder dist/
npm run preview   # preview hasil build
```

## 🗂️ Struktur

```
├── astro.config.mjs        # konfigurasi Astro + i18n + domain
├── public/
│   ├── cv.pdf              # CV (placeholder, ganti!)
│   ├── favicon.svg
│   ├── og-image.png
│   └── images/projects/    # sampul proyek (SVG)
├── scripts/
│   └── generate-assets.mjs # generate ulang og-image.png & cv.pdf placeholder
└── src/
    ├── components/         # Navbar, Hero, About, Projects, dll.
    ├── data/
    │   ├── site.ts         # nama, email, sosial, statistik
    │   ├── projects.ts     # daftar proyek
    │   ├── skills.ts       # kelompok keahlian + ikon
    │   └── experience.ts   # timeline kerja & pendidikan
    ├── i18n/
    │   ├── ui.ts           # seluruh teks ID/EN
    │   └── utils.ts        # helper bahasa
    ├── layouts/BaseLayout.astro
    ├── pages/
    │   ├── index.astro     # versi Indonesia
    │   ├── en/index.astro  # versi Inggris
    │   └── 404.astro
    └── styles/global.css   # design tokens & animasi
```

## ✏️ Kustomisasi

1. **Identitas & kontak** — edit `src/data/site.ts`
   (nama, inisial, role, email, lokasi, sosial, statistik).
2. **Proyek** — edit `src/data/projects.ts`, lalu ganti gambar di
   `public/images/projects/` (rasio 8:5, mis. 800×500).
3. **Keahlian** — edit `src/data/skills.ts`. Ikon memakai
   [Simple Icons](https://simpleicons.org/) lewat `@iconify-json/simple-icons`.
4. **Pengalaman & pendidikan** — edit `src/data/experience.ts`.
5. **Teks & terjemahan** — edit `src/i18n/ui.ts`.
6. **CV** — ganti `public/cv.pdf` dengan CV asli Anda.
7. **Domain** — ganti `site` di `astro.config.mjs` dengan domain final
   agar canonical/OG tags benar.
8. **OG image** — ganti `public/og-image.png` atau jalankan
   `node scripts/generate-assets.mjs` (ukuran ideal 1200×630).

## 🌐 Rute

| URL    | Bahasa    |
| ------ | --------- |
| `/`    | Indonesia |
| `/en/` | English   |

Routing diatur di `astro.config.mjs` (`prefixDefaultLocale: false`).

## ▲ Deploy ke Vercel

1. Push proyek ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new) → import repo.
3. Vercel mendeteksi Astro otomatis:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy. Tambahkan custom domain di **Settings → Domains** jika ada.

Tidak perlu konfigurasi tambahan — situs sepenuhnya statis.

## 📄 Lisensi

Bebas dipakai dan dimodifikasi untuk kebutuhan pribadi.
