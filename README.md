# MBG Converter

Web app interaktif untuk menerjemahkan angka ekonomi ke unit **MBG (Makan Bergizi Gratis)** agar skala anggaran lebih mudah dipahami.

## What This App Does

- Konversi multi-input ke MBG (Currency, Rice, Transportation, Custom).
- Live counter aliran anggaran MBG per detik/menit/jam/hari.
- Halaman **Price** dengan forecast chart bulanan dari **Januari 2026 sampai Januari 2031** menggunakan asumsi inflasi tahunan.
- Halaman **References** untuk transparansi sumber dan asumsi model.
- UI modern dengan dark/light mode, glassmorphism, motion animation, dan mobile-first layout.

## Core Assumptions (Current Baseline)

- Total anggaran harian MBG: `Rp1.200.000.000.000`
- Target penerima: `82.900.000`
- Baseline unit MBG:
  - `1 MBG = dailyBudget / recipients`
  - `1 MBG ≈ Rp14.475,27`
- Breakdown baseline:
  - Bahan makanan: `Rp10.000`
  - Operasional: `Rp4.475,27`

Catatan: angka di aplikasi bersifat model edukatif dan bisa direvisi sesuai kebijakan terbaru.

## Key Formulas

- `MBG = Rupiah / mbgUnitRupiah`
- `Rupiah = jumlah × hargaSatuan` (untuk rice/transport/custom)
- Forecast bulanan (Price):
  - `monthlyRate = (1 + annualInflation)^(1/12) - 1`
  - `value_t = baseline × (1 + monthlyRate)^t`

## Pages

- `/` Home: Hero, converter, live counter, insights, info.
- `/references`: Daftar referensi MBG + asumsi model.
- `/price`: Forecast chart MBG 2026–2031 berdasarkan inflasi tahunan.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Framer Motion

## Run Locally

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run start
```

## References Used In App

- BGN: Anggaran bahan makan Rp8.000–Rp10.000  
  https://www.bgn.go.id/news/siaran-pers/bgn-ingatkan-anggaran-bahan-makan-mbg-rp8000-rp10000-bukan-rp15000

- BGN: Klarifikasi rincian porsi MBG  
  https://www.bgn.go.id/news/siaran-pers/klarifikasi-bgn-terkait-viral-menu-mbg-berupa-bahan-mentah-di-tangerang-selatan

## License

For awareness & education.
