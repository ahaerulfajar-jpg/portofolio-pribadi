# Portofolio Pribadi

Website portofolio pribadi satu halaman dengan dua bahasa (Indonesia & Inggris), dibangun dengan **Astro 7**, **Tailwind CSS v4**, dan **TypeScript**. Desain gelap modern dengan aksen neon.

## ✨ Fitur

- **Bilingual** — `/` (Indonesia) dan `/en/` (Inggris) dengan tombol switch bahasa.
- **Section lengkap** — Hero, Tentang, Proyek, Keahlian, Pendidikan & Sertifikasi, Kontak.
- **Dark modern** — gradient navy/teal→violet, glass card, grid dekoratif.
- **Foto profil** — portrait cutout di depan mockup code editor, chip mengambang, dan aksen neon.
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
npm run build        # build ke folder dist/
npm run preview      # preview hasil build
npm run format       # rapikan format seluruh kode (Prettier)
npm run format:check # cek apakah format sudah rapi
```

## 🗂️ Struktur

```
├── astro.config.mjs        # konfigurasi Astro + i18n + domain
├── .prettierrc.json        # aturan format kode
├── .prettierignore         # file yang tidak perlu diformat
├── public/
│   ├── cv.pdf              # CV asli yang bisa diunduh
│   ├── favicon.png         # ikon tab browser dari logo
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   ├── images/
│   │   ├── brand/           # logo personal (WebP + PNG)
│   │   ├── profile/         # foto profil Hero (WebP/PNG)
│   │   └── projects/        # sampul proyek (WebP/SVG)
├── scripts/
│   ├── generate-assets.mjs # generate ulang og-image.png
│   └── format-dist.mjs     # rapikan HTML hasil build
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
   (nama, role, email, telepon/WhatsApp, lokasi, sosial, foto, statistik).
2. **Proyek** — edit `src/data/projects.ts`, lalu ganti gambar di
   `public/images/projects/` (rasio 8:5, mis. 1200×750). Isi `demo` atau
   `repo` untuk menampilkan tombol tautan di kartu proyek.
3. **Keahlian** — edit `src/data/skills.ts`. Ikon memakai
   [Simple Icons](https://simpleicons.org/) lewat `@iconify-json/simple-icons`.
4. **Pendidikan & sertifikasi** — edit `src/data/experience.ts`. File PDF
   sertifikat disimpan di `public/certificates/`, lalu isi `file`,
   `credentialId`, dan `result` pada entri terkait.
5. **Teks & terjemahan** — edit `src/i18n/ui.ts`.
6. **CV** — ganti `public/cv.pdf` jika CV Anda diperbarui.
7. **Domain** — ganti `site` di `astro.config.mjs` dengan domain final
   agar canonical/OG tags benar.
8. **OG image** — ganti `public/og-image.png` atau jalankan
   `node scripts/generate-assets.mjs` (ukuran ideal 1200×630).

### Logo & favicon

- **Logo web** — `public/images/brand/logo.webp` (512×512, transparan) dengan
  cadangan `logo.png`. Dipakai di navbar, footer, kartu Tentang, favicon, dan
  OG image.
- **Favicon** — `public/favicon.png` (64×64) dan `public/apple-touch-icon.png`
  (180×180).
- **OG image** — `node scripts/generate-assets.mjs` memakai `logo.png` sebagai
  logo di gambar preview sosial.

### Foto profil

- Foto Hero ada di `public/images/profile/`:
  - `portrait.webp` (900×1200, transparan) — dipakai di Hero.
  - `portrait-600.webp` — versi kecil untuk layar HP.
  - `portrait.png` (900×1200) — cadangan/versi editable.
- Rasio **3:4**, subjek di tengah, latar transparan atau polos. Ganti ketiga
  file dengan nama yang sama, atau sesuaikan `photo` di `src/data/site.ts`.
- Sumber asli ada di `haerul fajar.png`. Jalankan
  `node scripts/generate-assets.mjs` untuk memotong bagian dada ke atas
  (crop 3:4) lalu membuat ketiga file di atas.
- Mockup code editor, glow, dan chip diatur di `src/components/Hero.astro`.
- Kartu kode `developer.ts` ada di section Tentang (`src/components/About.astro`).

## 🧹 Format Kode

Seluruh kode dirapikan dengan [Prettier](https://prettier.io/) dan
`prettier-plugin-astro`. Aturannya ada di `.prettierrc.json`.

```bash
npm run format        # tulis ulang semua file dengan format rapi
npm run format:check  # hanya memeriksa, tanpa mengubah file
```

File hasil build (`dist/`), dependensi, dan aset biner (gambar/PDF) dilewati
melalui `.prettierignore`, jadi aman dijalankan kapan saja.

`npm run build` juga otomatis merapikan `dist/index.html` dan halaman HTML
lainnya lewat `scripts/format-dist.mjs`, sehingga hasil build tetap mudah
dibaca. File yang diedit tetap file sumber di `src/` — perubahan pada `dist/`
akan tertimpa saat build berikutnya.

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
