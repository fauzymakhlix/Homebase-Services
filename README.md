# Homebase Services — website bundle

Single-page website for **Homebase Services**, 115 Golden Hillock Road, Small Heath,
Birmingham, B10 0DP · 0121 448 9270 · 07809 744 110.

## What's inside

```
homebase-services-website/
├── site/
│   └── index.html      ← ready-to-use website (one self-contained file)
├── source/             ← React + Vite + Tailwind source project
│   ├── index.html
│   ├── package.json / package-lock.json
│   ├── tsconfig.json / vite.config.ts
│   └── src/
│       ├── App.tsx, main.tsx, index.css
│       ├── data/site.ts        ← all business details, services, reviews, FAQs, areas
│       ├── components/         ← Header, Hero, CallbackForm, Services, ServiceAreas,
│       │                          Commercial, Social (Reviews/FAQ/CTA), Footer, MobileCallBar
│       └── assets/             ← both photographs, embedded as base64
├── CHANGES.md          ← itemised list of every content change made
└── README.md           ← this file
```

## Option 1 — publish as-is (no build needed)

Upload `site/index.html` to any web host (or drop it in a folder and open it in a browser).
Everything — styles, scripts, both photographs — is inlined into that single file, so there are
no missing assets, no external image hosts and no platform watermarks or badges.
The only outside request is the Google Fonts stylesheet; if it is blocked the page falls back
to the system font stack and still looks correct.

## Option 2 — edit and rebuild from source

```bash
cd source
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # writes a fresh single-file dist/index.html
```

Business details, the 8 services, the three customer reviews, the FAQs and the four coverage
areas are all defined in `source/src/data/site.ts` — edit that file and rebuild.

## Content notes

- Phones are clickable `tel:` links throughout: `0121 448 9270` (landline) and
  `07809 744 110` (mobile / emergency).
- Trust bar shows only real credentials: Gas Safe Registered, NICEIC Approved,
  2-Hour Emergency Callout, Domestic & Commercial.
- No invented statistics, prices, review counts, registration numbers or opening hours.
- Customer quotes are the client's published testimonials (Johns, Hassan, Clarke).
- The callback form is interactive: inline validation, service/area pre-fill from the cards,
  and a realistic confirmation panel with a reference number.
- In a gas emergency the page points visitors to the National Gas Emergency Service on 0800 111 999.

## Accessibility / behaviour notes

- Semantic landmarks, skip link, `aria-expanded` on the FAQ and area accordions.
- Area cards and service cards scroll back to the hero form and pre-select what was clicked.
- Respects `prefers-reduced-motion`; sticky mobile call bar on small screens.
