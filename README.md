# כרמית BeautyClinic

Mobile-first, RTL Hebrew website for **Carmit Asolin's** advanced cosmetics clinic in Kiryat Haim, Israel.

## ✦ Features

- **Hebrew RTL** layout with luxury editorial aesthetic
- **Mobile-first responsive** design (works flawlessly from 320px → 4K)
- **3D floating elements** with mouse-tracked parallax
- **Scroll-triggered reveal animations** via `IntersectionObserver`
- **3D tilt** on cards/portraits (`perspective`, `rotateX/Y`)
- **Floating WhatsApp button** with pulse animation
- **Sticky mobile bottom CTA** for instant tap-to-call / book
- **Smooth scroll** with sticky-nav offset
- **Accessibility**: skip-link, ARIA labels, semantic HTML, focus rings, `prefers-reduced-motion` support
- **SEO optimized**: meta tags, OpenGraph, Twitter cards, JSON-LD `BeautySalon` schema, sitemap, robots
- **Performance**: zero dependencies, system fonts fallback, CSS-only animations where possible

## ✦ Stack

Pure HTML / CSS / vanilla JavaScript. No build step.

## ✦ Files

| File | Purpose |
|---|---|
| `index.html` | Single-page layout (Hero, About, Services, Approach, Gallery, Testimonials, FAQ, Contact, Footer) |
| `styles.css` | Theme system, responsive grid, animations |
| `script.js` | Mobile menu, reveal observer, 3D tilt, parallax, smooth scroll, form handler |
| `favicon.svg` | Brand mark |
| `manifest.json` | PWA manifest |
| `robots.txt` | Crawler directives |
| `sitemap.xml` | URL map for search engines |

## ✦ Theme

- Background: warm cream `#F6EFE6`
- Accent: rose-gold `#C8A27C` / bronze `#9C6B3F`
- Ink: espresso `#2B1E15`
- Display: **Frank Ruhl Libre** (Hebrew serif)
- Body: **Heebo** (Hebrew sans)
- Italic: **Cormorant Garamond**

## ✦ Run locally

Just open `index.html` in any modern browser — no server needed.

```bash
# Optional: serve with Python for proper headers
python -m http.server 8000
```

## ✦ Deploy

Static — drop into any host (Netlify, Vercel, GitHub Pages, S3).
