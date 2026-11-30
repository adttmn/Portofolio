# Praditya Rizky Permana — Personal Portfolio

Personal portfolio dengan Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP, dan Lenis. UI hasil port dari versi Vue 3 sebelumnya — CSS dan markup dipertahankan sama persis.

## Menjalankan project

Pastikan Node.js >= 20.9 terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build production

```bash
npm run build
npm run start
```

`npm run preview` adalah alias untuk `npm run start`. Hasil build ada di folder `.next/`.

## Struktur

```text
praditya-portfolio/
├── app/              # SATU-SATUNYA source code website
│   ├── globals.css   # semua CSS tampilan
│   ├── layout.tsx    # <html>, metadata, font Google
│   └── page.tsx      # seluruh konten + animasi GSAP/Lenis (client component)
├── .next/            # hasil build (generated, jangan diedit)
├── package.json
└── tsconfig.json
```

## Yang perlu kamu personalisasi sebelum publish

1. Ganti `hello@yourdomain.com` dengan email profesional milikmu (`app/page.tsx`).
2. Ganti link GitHub dan LinkedIn pada bagian Contact dengan profil asli.
3. Pastikan deskripsi project sesuai fitur yang benar-benar sudah dibuat.
4. Ganti mockup ilustratif pada project cards dengan screenshot aplikasi asli.
5. Tambahkan URL live demo dan repository setelah tersedia.
6. Sesuaikan daftar skill berdasarkan kemampuan yang benar-benar kamu kuasai.

## Catatan

- Ilustrasi hero dan preview project dibuat menggunakan CSS sehingga tidak bergantung pada gambar stok.
- GSAP mengatur entrance dan scroll reveal; Lenis mengatur smooth scrolling. Keduanya di-setup dan dibersihkan di `useEffect` pada `app/page.tsx`.
- `prefers-reduced-motion` hanya ditangani di CSS; animasi GSAP belum memeriksanya.
- Form kontak belum dibuat; tombol kontak menggunakan `mailto:` sebagai titik awal.
