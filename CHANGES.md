# Homebase Services — website update summary

Updated the existing single-page design in place. The dark-green hero, interactive area
response cards, FAQ accordion, callback form and both photographs are all unchanged in
layout — only the content, credentials and copy were corrected.

## 1. Real business details
- **Name:** Homebase Services
- **Address:** 115 Golden Hillock Road, Small Heath, Birmingham, B10 0DP — now used in the
  hero, coverage note, final CTA and footer (invented "Small Heath B10" shorthand removed).
- **Landline:** 0121 448 9270 → `tel:01214489270` (hero, header strip, header button,
  mobile menu, footer, FAQ, final CTA, form confirmation).
- **Mobile / emergency:** 07809 744 110 → `tel:07809744110` (hero, header strip, area cards,
  commercial block, footer with "Emergency" tag, sticky mobile bar, FAQ, final CTA).
- **Email:** `admin@homebaseservices.co.uk` (their published address, replacing the invented
  `jobs@…`).
- **Service areas:** Birmingham, Solihull, Sutton Coldfield, Walsall — used consistently in
  the area cards, footer, CTA and FAQ. The invented "15-mile radius" claim was removed.

## 2. Dark-green trust bar — invented stats replaced
`12,400+ / 4.9/5 / 18 yrs / 30–45` and every unverified review count ("4.9 from 640+ local
reviews", "4.9 / 5 · 640+ verified") are gone. The four items are now:

1. Gas Safe Registered — Certified gas & boiler engineers
2. NICEIC Approved — Qualified electrical contractors
3. 2-Hour Emergency Callout — Fast local response across Birmingham
4. Domestic & Commercial — Homes, landlords, restaurants & takeaways

## 3. The exact 8 services
1. Boiler Installation
2. Boiler Repair & Servicing
3. Landlord Gas & Electric Certificates (CP12 & EICR)
4. Commercial Restaurant & Takeaway Certificates
5. Tandoori Oven Repair & Services
6. Canopy Cleaning & Repair
7. Cooker Installation & Repair
8. Electrical Rewiring

Invented prices ("from £79 call-out", "£89 annual plan", "from £1,850", "£60 per property",
"from £120", "0% finance", "10-yr warranty", "12-month parts warranty") were all removed and
replaced with short, factual descriptors. Service blurbs were rewritten from the client's own
service wording rather than generic boiler copy.

## 4. Real customer reviews
Each quote is the client's actual published testimonial, with the requested context added:

- **Johns** — Small Heath, Birmingham · Winter heating & hot water repair
- **Hassan** — Restaurant owner, Birmingham · Gas certificates, canopy & tandoori oven servicing
- **Clarke** — Landlord, Sutton Coldfield · Gas Safety CP12 & EICR certificates

Generic names (Priya K., Imran H., David M.) removed.

## 5. Clean export
- No platform watermarks, builder badges, floating ribbons or attribution links in the HTML,
  CSS or JS (verified by scanning the built file).
- Both photographs are embedded as base64, so the single file is fully self-contained — no
  external image hosts (the Pexels URLs were replaced with the images embedded in the page).
- Callback form is still fully interactive: inline validation (name, UK phone, service,
  postcode), area/preferred-time selects, and a realistic confirmation panel with reference
  number, service, area, postcode, callback number, Small Heath office note and the
  National Gas Emergency Service reminder. "Reset demo" was renamed "Send another request".

## Other accuracy fixes
- Removed the invented Gas Safe registration number "512 678" (now just "Gas Safe
  Registered") and the invented opening hours ("Mon–Sat 7am–8pm · Emergency cover 24/7").
- "30–45 min / 45–60 min / 50–70 min" response windows replaced with the client's real
  2-hour emergency callout claim.
- Copy now reflects both trades (plumbing/heating **and** electrical, Gas Safe + NICEIC).
- Page title/meta description updated to the real business, address and service list.

## Files
- `homebase-services.html` — final clean single-file site (open directly in a browser).
- `homebase-services-website-updated.zip` — full React + Vite + Tailwind project
  (`src/`, config, plus the built `dist/index.html`). Run `npm install && npm run build`.
