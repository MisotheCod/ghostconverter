# GhostConverter

**The Invisible File Converter.** Convert files 100% client-side, directly in your browser. No uploads, no servers, no file size limits, always free.

👉 **Live at [ghostconverter.app](https://www.ghostconverter.app)**

## What it does

GhostConverter converts images (and more, via the WebAssembly ffmpeg engine) entirely on your device. Because nothing is ever uploaded, conversions are instant, private, and free with no size limits.

- **100% client-side** — WebAssembly + browser APIs, zero server processing
- **Private by design** — your files never leave your device
- **No uploads, no accounts, no paywalls** — unlimited file size
- **Theme toggle** — light & dark mode
- **Ad-supported** — Google AdSense keeps it free

## Supported conversions

Image conversions currently include:

- HEIC → JPG / PNG
- WebP → JPG / PNG
- PNG → WebP / JPG
- JPG → WebP / PNG
- AVIF → JPG / PNG
- BMP → JPG / PNG

Each conversion has a dedicated, SEO-optimized landing page at `/{from}-to-{to}`.

## Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, TypeScript)
- **[React 19](https://react.dev)**
- **[Tailwind CSS v4](https://tailwindcss.com)**
- **[@ffmpeg/ffmpeg](https://github.com/ffmpegwasm/ffmpeg.wasm)** — WebAssembly conversion engine
- **heic-to / heic2any** — HEIC decoding in-browser
- **[next-themes](https://github.com/pacocoursey/next-themes)** — theme toggle
- Deployed on **[Vercel](https://vercel.com)**

> **Note:** the ffmpeg WASM worker requires `Cross-Origin-Embedder-Policy: require-corp` and `Cross-Origin-Opener-Policy: same-origin` headers (configured in `next.config.js`).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/
│   ├── [tool]/page.tsx      # dynamic converter page (/{from}-to-{to})
│   ├── layout.tsx           # root layout (fonts, AdSense, favicons)
│   ├── page.tsx             # homepage
│   ├── privacy/page.tsx     # privacy policy
│   ├── terms/page.tsx       # terms of service
│   ├── sitemap.ts           # sitemap.xml
│   └── robots.ts            # robots.txt
├── components/
│   ├── ConverterEngine.tsx  # core client-side conversion engine
│   ├── ConverterWrapper.tsx
│   ├── FormatSelector.tsx   # mad-lib FROM → TO selector
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
└── lib/
    └── conversions.ts       # supported conversions config (the SEO brain)
```

## Deploy on Vercel

```bash
vercel --prod
```

The site is deployed from this repo to Vercel, serving `ghostconverter.app`.
## Optional support link

Set `NEXT_PUBLIC_GHOST_SUPPORT_URL` to the public HTTPS URL of the hosted support page and redeploy. Without it, the link is hidden. With it, the link appears below the conversion results after a visitor clicks Download. No file data is sent to the payment page.
