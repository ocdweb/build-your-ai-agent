# Build Your Own Agent: landing page

Static landing page for the Build Your Own Agent programme (Legacy Media). This repository root is the web root: deploy it as is.

```
/
├── favicon.ico
├── index.html              ← entry file
├── robots.txt
├── site.webmanifest
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── img/
        ├── favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192/512.png
        ├── og-image.jpg          (1200×630 social share image)
        ├── icons/                (tool logos used in the hero diagram)
        └── videos/               (YouTube poster frames, WebP + JPEG fallback)
```

Deploy everything except `README.md` and `.gitignore` (both are harmless if uploaded). No build step is needed. It's plain HTML, CSS and JS, so it runs on any static host (Netlify, Vercel, Cloudflare Pages, S3, cPanel/Apache, WordPress uploads, etc.).

## Before going live (still to do)

1. **"Get started" buttons.** Already set. All four point to `https://legacymedia.oneclickdigital.net.au/build-your-ai-agent`. To change the destination later, find and replace that URL in `index.html`.
2. **Domain-specific tags** in `<head>` of `index.html`:
   - Uncomment `<link rel="canonical" href="https://YOUR-DOMAIN/">`
   - Add `<meta property="og:url" content="https://YOUR-DOMAIN/">`
   - Change `og:image` and `twitter:image` to the absolute URL (`https://YOUR-DOMAIN/assets/img/og-image.jpg`). Facebook and LinkedIn need absolute image URLs.
3. Optional: add your analytics or pixel snippet just before `</head>`.

## Cache busting

CSS and JS are loaded with `?v=20261203`. When you change either file, bump that value in `index.html` so returning visitors get the new version.

## Recommended server settings

- Enable gzip or brotli for `.html`, `.css`, `.js`, `.svg`, `.webmanifest`.
- Long cache for `assets/` (e.g. `Cache-Control: public, max-age=31536000`) and short or no cache for `index.html`.
- If you set a Content-Security-Policy, allow:
  - `style-src 'self' https://fonts.googleapis.com`
  - `font-src https://fonts.gstatic.com`
  - `frame-src https://www.youtube-nocookie.com`

## What changed from the design file

- Video testimonials are wired to YouTube (Andrew `QNDYK09cPi0`, Paul `sDcO4bG9gC4`, Matt `Y7HwFq7M4kg`). They show a local poster image and only load the YouTube player (privacy-enhanced `youtube-nocookie.com`) when clicked. Without JavaScript, the cards link to YouTube.
- Tool logos are now local files instead of being hot-linked from Google's favicon service. Gmail and Calendar now use their real logos, where both previously showed a generic "G". BuildPass now uses its real logo instead of a globe.
- CSS and JS moved to external files. Removed about 80 unused CSS classes left over from earlier versions.
- The Google "G" logo is defined once as an SVG symbol instead of 15 inline copies. HTML went from 69 KB to 26 KB.
- Font request trimmed to the five Poppins weights actually used.
- Accessibility: keyboard-focusable video cards with labels, visible focus rings, star-rating labels, `aria-expanded` on "Read more", a text description of the hero diagram, and reduced-motion support.
- Performance: the hero diagram animation pauses when it is off screen. Below-the-fold images lazy-load. All images have explicit sizes, so the layout doesn't shift as they load.
- Added favicon set, web manifest, Open Graph/Twitter tags and robots.txt.
