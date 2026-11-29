# M. S. Naz High School — Official Web Platform (`msns-home`)

[![CI](https://github.com/H410M-H/msns-home/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/H410M-H/msns-home/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/H410M-H/msns-home?include_prereleases&style=flat-square)](https://github.com/H410M-H/msns-home/releases) [![Discussions](https://img.shields.io/github/discussions/H410M-H/msns-home?style=flat-square)](https://github.com/H410M-H/msns-home/discussions)
[![Live Site](https://img.shields.io/badge/Live-msns.edu.pk-10b981?style=flat-square)](https://www.msns.edu.pk)

Official public-facing website, online admissions portal, academic prospectus, media gallery, and student downloads platform for **M. S. Naz High School** ([https://www.msns.edu.pk](https://www.msns.edu.pk)).

## 📸 Screenshots

| Home & Results Showcase | Academics Curriculum |
| :---: | :---: |
| ![Home](docs/screenshots/home.png) | ![Academics](docs/screenshots/academics.png) |

| Admissions Portal |
| :---: |
| ![Admissions](docs/screenshots/admission.png) |

## ✨ Key Features

- **Modern Institutional Portal**: Dedicated routes for `/about`, `/academics`, `/admission`, `/admission/apply`, `/campus`, `/achievements`, `/faculty`, `/downloads`, `/resources`, and campus locations (`/ghakhar`, `/wazirabad`).
- **Dual-Tier Media Pipeline**:
  - **Ingress**: Server-side Sharp image compression (EXIF orientation normalization, `<= 2048px` clamping, AVIF/WebP/MozJPEG) uploaded to **Cloudflare R2** via AWS S3 SDK.
  - **Egress**: Immutable CDN caching (`Cache-Control: public, max-age=31536000, immutable`) via `/api/images/[...key]` and Next.js Image Optimization.
- **SEO & Discoverability**: Canonical metadata, OpenGraph assets, search crawler ping script (`npm run ping:crawlers`), and Google Maps integration.
- **Interactive Motion & UI**: Radix UI primitives, Tailwind CSS v4, kinetic headings, 3D tilt cards, and WhatsApp admissions assistance.

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling & UI | Tailwind CSS v4, Radix UI, Lucide Icons |
| Storage | Cloudflare R2 (`@aws-sdk/client-s3`) |
| Email & Maps | SMTP / Nodemailer, Google Maps API |
| Deployment | Vercel (`vercel.json`) + Cloudflare Edge |

## 🚀 Getting Started

```bash
git clone https://github.com/H410M-H/msns-home.git
cd msns-home
npm ci
cp .env.example .env.local
npm run dev
```

### Environment Variables

Configure `.env.local` using `.env.example`:
- `AWS_ENDPOINT_URL`, `AWS_DEFAULT_REGION`, `AWS_S3_BUCKET_NAME`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `GALLERY_API_SECRET`, `GOOGLE_MAPS_API_KEY`

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript strict check |
| `npm run lint` | Run ESLint |
| `npm run media:avif` | Convert/optimize media assets to AVIF |
| `npm run ping:crawlers` | Ping search engines on deployment |

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for deep media pipeline documentation.
