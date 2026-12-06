# Renomax Energy — Current Website Audit

Site: https://renomaxenergy.com/ · Audited 2026-12-06 · Method: dual-agent Impeccable critique (independent design/content review + deterministic detector and technical scan), plus a review of SolarSquare.in and the brand identity proposal.

Stack found: WordPress 6.8 + Elementor Pro + Slider Revolution + SiteOrigin North theme, Chaty WhatsApp widget, Yoast SEO, hosted on Hostinger. Most pages last edited January 2022.

---

## 1. Verdict

**Design health: 19/36 (53%, "Acceptable" — major work needed).** The site works mechanically but persuades no one. It looks like a 2021 Elementor demo for any solar company in any country: foreign drone footage, US/Australian copy, stock and borrowed imagery, five fonts. Renomax's real strengths — a father-son engineering team with 35 years' combined experience, hybrid/battery expertise, a data-logger energy audit, honest per-kW pricing — are buried or missing.

For a 35+ buyer, the site answers none of the three questions that decide the call: **"How much will it cost me after subsidy?", "How much will I save?", and "Can I trust these people?"**

## 2. Nielsen heuristic scores

| # | Heuristic | Score | Key issue → next point |
|---|---|---|---|
| 1 | Visibility of system status | 2 | Hero shows a spinner on grey before the slider paints; text fades in ghosted on scroll; no "we'll call you within X hours" after submit (F9, F11, F4) |
| 2 | Match with the real world | 2 | Jargon (EPC, SAPS, LEC, DoD, kVA) and foreign concepts (snow, tax credits, energy retailers); form asks for "bimonthly kWh" instead of the ₹ EB bill (F6, F15, F4) |
| 3 | User control and freedom | 3 | Simple brochure; WhatsApp popup auto-opens over content (F13) |
| 4 | Consistency and standards | 2 | Five CTA labels, three lifetime claims (25 / 25+ / 20+), "About us" opens "Why Renomax ?", five fonts, two themes (F10, F14, F18) |
| 5 | Error prevention | 2 | Free-text kWh and roof area with mixed units; email required but name optional; phone field mapped as `email` (F4) |
| 6 | Recognition rather than recall | 2 | Price, payback, loans and warranty hidden in the Contact page FAQ (F7) |
| 7 | Flexibility and efficiency | n/a | Single-visit marketing site; no repeat workflows |
| 8 | Aesthetic and minimalist design | 2 | 10,735 px mobile home page, repeated blocks on every page, cartoon collage, ghosted text (F11, F12, F16) |
| 9 | Error recovery | 2 | Default form errors only; bad data from free-text fields fails silently (F4) |
| 10 | Help and documentation | 2 | Useful FAQ exists but is buried; no cost/subsidy guide (F3, F7) |
| | **Total** | **19/36** | **Acceptable (53%)** |

Heuristic 7 is n/a; heuristic 10 is scored because buyers genuinely need cost and subsidy help on this site.

## 3. Design specificity

**Review:** Category-interchangeable. Nothing visual or verbal belongs only to a Coimbatore installer. No local rooftops, no faces, no Tamil Nadu tariff or TNPDCL references, no Coimbatore landmarks or neighbourhoods.

**Detector (automated scan):** findings on every page scanned — 13 home desktop, 15 home mobile, 12 Solar for Home, 21 Our Products, 16 Contact. Confirmed real:
- Brand green `#76C208` fails contrast both ways (2.2:1) on primary CTAs and headings; orange `#F9A11B` 2.1:1; `#58B445` 2.6:1.
- Product headings render at **4.5 px on phones** (`font-size: 1.2vw` with no mobile override).
- Wide letter-spacing on product list items; 8 px bottom-border accents on rounded cards; tight 1.0 leading.

Not worth acting on as written: the four Chaty widget findings per page (fix by closing the popup by default), the faint background textures, and the advisory straggler-word notes.

Both reviews agree on contrast, the WhatsApp popup, and image quality. The detector caught the 4.5 px mobile headings that the visual review missed.

## 4. What's working

1. **Honest pricing exists**: ₹45–75k/kWp on-grid, ₹60–85k/kWp hybrid, 3–7 year payback, bank loans, 2–3 day install. Few local installers publish this; it's just hidden on Contact.
2. **A real story**: father-son team, 35 years combined in electrical utility and PV design, hybrid/battery specialism, data-logger energy estimation. A strong local-trust narrative.
3. **Basics are present**: clear 4-step process, phone and address on every page, WhatsApp wired to a real number, decent server response (0.16 s first byte), no layout shift.

## 5. Priority issues

**[F1 · P0] Embarrassing pages are public and indexed.** `/template/` is a San Francisco luxury-rental demo with dollar prices; `/maintenance/` says "under construction"; a 2021 "UNDER CONSTRUCTION" blog post has an open comment box and exposes an admin username. A careful buyer or Google finds these. → Delete them now, even before the redesign.

**[F2 · P0] Zero proof.** No projects, kW installed, customer count, testimonials, Google reviews, certifications, founder names or photos. "© 2021" and dead social icons suggest the business may have closed. → Proof strip, local case studies with real photos, Google reviews, empanelment badges, founders section.

**[F3 · P0] No subsidy information.** PM Surya Ghar (up to ₹78,000 for 3 kW+) is the #1 decision driver for Indian homeowners since 2024, and it's absent. → Subsidy section: amount by kW, eligibility, "we file it for you", net-cost example.

**[F4 · P1] The quote form repels leads.** 8 fields, including bimonthly kWh and roof area as free text in "Sq.ft or Sq.m", email required, no "what happens next". No spam protection. → Two-step form: name + phone first, then optional bill amount in ₹ via a slider.

**[F5 · P1] Mobile can't tap to call.** No `tel:`/`mailto:` links anywhere; the form sits ~8,600 px down the mobile home page; product headings are 4.5 px. → Sticky mobile bar: Call · WhatsApp · Get estimate.

**[F6 · P1] Commercial/industrial copy is wrong for India.** US/Australian template text (snow, hail, tax credits, energy retailers), a physics error ("chemical reactions"), and a likely-wrong tax claim (100% accelerated depreciation; currently 40% — confirm with a CA). This hurts credibility with a factory CFO. → Rewrite for Tamil Nadu C&I.

## 6. Persona red flags

- **Mr. Kumar, 52, Coimbatore homeowner on his phone:** looks for "how much for my house?" and "how much subsidy?" — neither on Home or Solar for Home. Can't tap the phone number. Sees no local faces or reviews; "© 2021" makes him wonder if the company exists. Calls a competitor who shows "3 kW ₹X, subsidy ₹78,000, EMI ₹Y".
- **Ms. Priya, 40, ops head, textile mill, 200 kW:** the Business page never says "industrial", names no client, gives no kW delivered, no case study with payback or IRR, no RESCO/OPEX option, no O&M terms. The form lists "Hospitals" and "Temporary Connection" next to "Industrial". She won't submit a 200 kW enquiry through a domestic form.
- **First-timer:** doesn't know hybrid vs on-grid vs off-grid; no "which is right for me" guide; doesn't know where to find kWh.
- **Mobile user:** grey spinner hero, 13 screens of scrolling, 13 px nav text, WhatsApp bubble overlapping back-to-top.
- **Stress tester:** finds the SF rental page, under-construction pages, 404 sitemap entries, contradictory claims.

## 7. Technical issues

| Sev | Issue | Fix (on the new site) |
|---|---|---|
| P1 | Hero: Slider Revolution + 3.3 MB video + spinner | Static hero image of a real Renomax install; no autoplay video on mobile |
| P1 | 104 requests: 40 stylesheets, 28 scripts, 5 font families + 2 icon fonts, render-blocking jQuery | Lean build: 2 fonts (Montserrat + Inter per brand book), one SVG icon set, no jQuery |
| P1 | Sitemap lists 404s and placeholder pages | Clean sitemap from the new build |
| P1 | Social icons have no links | Real profile links or remove |
| P2 | No meta descriptions on inner pages; weak titles ("Home - Renomax") | Keyworded titles: "Solar Panel Installation in Coimbatore — Renomax Energy" |
| P2 | H1 missing on 3 pages, doubled on 3; footer text marked as headings | One H1 per page, semantic footer |
| P2 | No LocalBusiness schema; share image is a 260×80 logo | LocalBusiness/SolarEnergy schema with address, hours, phone; 1200×630 share image |
| P2 | All images have empty alt text | Descriptive alt text |
| P2 | Two viewport meta tags; duplicate form IDs | Clean markup |
| P2 | WhatsApp popup open by default | Closed by default; inline WhatsApp CTA with a prefilled message |
| P3 | No security headers; WordPress version exposed; HTML not edge-cached | Static/edge-cached hosting with headers |
| P3 | Site Kit installed but no analytics firing | GA4 + conversion events (form submit, call tap, WhatsApp tap) |

## 8. Content inventory (what we can reuse)

**Pages:** Home, Why Renomax (About), Solar for Home, Solar for Business, Our Products (Hybrid / Off-grid / On-grid), About Solar, Go Green (nearly empty), Contact (with FAQ). No blog, projects, calculator or subsidy page.

**Contact facts:**
- Phones: +91 73976 61275, +91 94439 31537 (WhatsApp on the first)
- Email: info@renomaxenergy.com, francis@renomaxenergy.com
- Address: 18, Vasanth Nagar, Opp. Housing Unit, Singanallur, Coimbatore – 641005
- Hours: Mon–Sat, 9 am – 6 pm

**Reusable facts (verify with the client before publishing):**
- Father-son founders, 35 years combined in electrical utility and PV design
- EPC: energy estimation with a data logger → 3D design → installation incl. DISCOM approval → go-live with remote monitoring
- Hybrid inverters 1–10 kVA (1-phase), 10–250 kVA (3-phase); off-grid 1–10 kVA
- Partners: Statcon Energia (distributor); SolarEdge, Fronius, Enphase, Canadian Solar, RenewSys
- Pricing (2022, needs updating): on-grid ₹45–75k/kWp; hybrid/off-grid ₹60–85k/kWp
- Payback 3–7 years; residential install 2–3 days; bank loans available
- Warranty: OEM + 1-year workmanship (weak vs market's 5+ years — worth revisiting)
- After-care: same-day call or callback within 36 hours

**Content to fix or drop:** "Invertor", "Hybrid Solar Panels", "Why Renomax ?", "chemical reactions", 100% accelerated depreciation, snow/hail/tax-credit copy, lead-acid battery figures (DoD ≥40%, ~80% efficiency), conflicting lifetime and savings claims, "guaranteed life".

**Imagery licence risk:** files named `shutterstock_278061716.jpg`, a Behance-style `29002b67202371.5b3180df7b72e.jpg`, and a diagram named `…sunerzy.jpg` (another company). Don't carry any of these over.

**Content gaps the new site must fill:**
- *Homeowners:* 3 kW / 5 kW price, PM Surya Ghar subsidy and net cost, monthly ₹ saving on a TNPDCL bill, EMI example, timeline, warranty per component, AMC/cleaning, local reviews and project photos, founders' faces.
- *Commercial/industrial:* kW range delivered, case studies (kW, annual units, savings, payback), TN tariff and net/gross metering, CAPEX vs RESCO/OPEX, 40% AD, generation monitoring, O&M SLA, client logos.
- *Trust:* MNRE / TNPDCL vendor empanelment, licences, GST, years in business, total kW, number of installs.

## 9. What to borrow from SolarSquare (the client's reference)

- **One promise, stated plainly**: "Solar that delivers on its promise. Guaranteed savings. End-to-end care."
- **Rating in the hero**: "★ 4.8 on Google | 15,000+ ratings" right under the CTA.
- **Segment chooser** directly after the hero: Homes / Housing Societies / Commercial, each with one benefit line.
- **Savings calculator**: PIN code + monthly bill → savings. This is their main lead capture.
- **"We handle everything"**: 4 steps — free home visit, free 3D design, install + subsidy paperwork, maintenance.
- **Big counters**: homes solarised, MW, ₹ crore subsidy delivered.
- **Bill-drop testimonials**: "₹4,000 → ₹300". Concrete, not adjectives.
- **28-question FAQ** answering cost, subsidy, roof type, monsoon, power cuts.
- **"See solar before you buy"**: an experience-centre visit as a soft conversion.

**Where Renomax can beat them:** local and personal (founders who visit your roof), hybrid/battery expertise for Coimbatore's power cuts, real C&I capability (SolarSquare is home-first), and a lighter, faster site. Their site throws JavaScript errors and is heavy.

## 10. Brand direction already approved (from the identity proposal)

- Logo: R with a lightning bolt; Primary Blue `#0A3D91`, Energy Green `#72C12C`, White, Slate Gray `#6B7280`
- Type: Montserrat (headings), Inter (body)
- Visual language: real imagery, clean geometry, bold blue→green gradients, simple line icons
- Values: trust, reliability, sustainability, innovation, long-term partnership

**Note:** Energy Green `#72C12C` with white text fails contrast (about 2.3:1), the same problem as the current site. Use it for accents and on dark blue, and use a darker green or dark text for buttons and small text.

## 11. All findings

| ID | P | Heuristic | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P0 | Trust | /template/, /maintenance/, 2021 post | SF real-estate demo, under-construction pages public and indexed | Delete; clean sitemap |
| F2 | P0 | Trust | Sitewide | No projects, numbers, reviews, certifications, founders | Proof strip, case studies, reviews, badges, founders |
| F3 | P0 | 2, 6 | Home, Solar for Home | No PM Surya Ghar or subsidy information | Subsidy section with net-cost example |
| F4 | P1 | 5, 9 | Quote form | 8 fields, free-text kWh and roof area, email required, phone mapped as email, no spam protection | Two-step form, ₹ bill slider, honeypot |
| F5 | P1 | Mobile | Sitewide | No tap-to-call; form 8,600 px down; 4.5 px headings | Sticky Call / WhatsApp / Estimate bar |
| F6 | P1 | 2, 4 | Solar for Business | US template copy, physics error, likely-wrong 100% AD claim | Rewrite for TN C&I |
| F7 | P1 | 6 | Contact FAQ | Price, payback and loans buried | "What it costs" block on Home and segment pages |
| F8 | P1 | Trust | Footer, Why Renomax | 6 dead social icons; © 2021 | Real links; dynamic year |
| F9 | P1 | 1, perf | Home hero | RevSlider, 3.3 MB video, spinner; 104 requests, 5 fonts | Static hero, lean build |
| F10 | P1 | 4 | Sitewide | Conflicting lifetime and savings claims; "guaranteed life" | One fact sheet; real warranty terms |
| F11 | P2 | 8 | Home, Business, Products | Ghosted scroll fade-ins; justified text; low contrast over sky | No text entrance animations; left-align; 4.5:1 |
| F12 | P2 | Brand | Go Green, Home | Cartoon collage, Shutterstock/Behance/Sunerzy files | Own Coimbatore install photography |
| F13 | P2 | 3, 8 | WhatsApp widget | Auto-opens; overlaps back-to-top on mobile | Closed by default; inline WhatsApp CTA |
| F14 | P2 | 4 | CTAs | Five quote labels; two equal hero buttons | One primary, one secondary |
| F15 | P2 | 2 | About Solar, Products | Jargon; lead-acid figures; typos | Plain language; LFP figures |
| F16 | P2 | Content | Go Green | Two slogans, nothing else | Merge into Home or make an impact page |
| F17 | P2 | 8 | Contact | Giant leaf logo first; contact below fold; zoom-10 map | Contact first; zoom 15 map + directions |
| F18 | P2 | 4 | Nav | "About us" → "Why Renomax ?"; 7 items; no Industrial, Projects or Subsidy | Home / Residential / Commercial & Industrial / Projects / Subsidy & Cost / About / Contact |
| F19 | P2 | A11y | Sitewide | Brand green 2.2:1, orange 2.1:1 contrast on CTAs and headings | Darker green for text/buttons |
| F20 | P2 | SEO | Sitewide | No meta descriptions, weak titles, H1 errors, no LocalBusiness schema, logo as share image | Full on-page SEO in new build |
| F21 | P3 | A11y | Sitewide | Empty alt text everywhere; 13 px mobile nav; 16/51 small tap targets | Alt text; 16 px+; 44 px targets |
| F22 | P3 | Ops | 404, blog | Old theme ("Nurturing the Future") | Branded 404 |
| F23 | P3 | Perf | Images | Upscaled infographic; 200–400 KB JPG/PNG | Right-sized WebP/AVIF |
| F24 | P3 | Security | Server | No security headers; WP version exposed | Headers on new hosting |
| F25 | P3 | Analytics | Sitewide | No analytics firing | GA4 + conversion events |
