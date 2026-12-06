# Renomax Energy: Website Plan

Status: **draft for approval.** All figures, projects and numbers are placeholders (see docs/04-client-inputs.md). Product context: PRODUCT.md. Lead strategies: docs/02-lead-strategies.md.

Mode: **Persuade** (marketing site; the visitor decides and acts). Primary action: get a free estimate (leaves phone number). Secondary actions: WhatsApp, call.

---

## 1. Sitemap

| Page | URL | Job | Main lead tool |
|---|---|---|---|
| Home | `/` | Answer cost, saving and trust in one scroll; route to segment | Mini savings calculator in hero |
| Solar for Homes | `/solar-for-homes/` | Everything a homeowner needs to decide | Full home calculator, subsidy checker |
| Solar for Business | `/solar-for-business/` | Commercial and industrial: ROI, case studies, terms | ROI calculator + management summary, 7-day load study |
| Cost & Subsidy | `/solar-cost-and-subsidy/` | PM Surya Ghar guide, price table, EMI, documents | Subsidy eligibility checker |
| Savings Calculator | `/solar-calculator/` | Standalone calculator (Home / Business tabs), linkable from ads and WhatsApp | Calculator with WhatsApp report |
| Projects | `/projects/` | Local proof: photos, size, savings by area | "Visit a system near you" (v2) |
| About | `/about/` | Father-son story, method, partners, service area | Callback |
| FAQ | `/faq/` | 25–30 plain answers, grouped | Soft CTA per group |
| Contact | `/contact/` | Phone, WhatsApp, callback, address, map | Callback with time choice |
| Thank you | `/thank-you/` | Confirms who calls and when; next steps | WhatsApp, share |
| Privacy | `/privacy/` | Data use (DPDP Act) | — |
| 404 | `/404` | Branded, with call and estimate links | — |

**Navigation (desktop):** logo · Homes · Business · Cost & Subsidy · Projects · About · phone number · **[Get free estimate]** button.
**Navigation (mobile):** logo · menu · sticky bottom bar **Call · WhatsApp · Free estimate**.
**Footer:** contact block (tappable), hours, service area, page links, brands, social links (only if real), © current year.

### Redirects from the old site (protect Google rankings)

| Old URL | New URL |
|---|---|
| /home | / |
| /why-renomax/ | /about/ |
| /solar-for-home/ | /solar-for-homes/ |
| /solar-for-business/ | /solar-for-business/ |
| /our-products/ (+ #hybrid, #offgrid, #ongrid) | /solar-for-homes/#systems |
| /about-solar/ | /faq/ |
| /go-green/ | / |
| /contact-us/ | /contact/ |
| /template/, /maintenance/, /2021/06/29/under-construction/, /author/*, /category/* | 410 Gone (or /) |

---

## 2. Page plans

### Home `/`

1. **Hero**
   - Headline (draft): *"Cut your EB bill by up to 90%. We handle the subsidy, the approvals and the installation."*
   - Sub: *"Rooftop solar for homes, businesses and factories across Coimbatore, designed by engineers who measure before they recommend."*
   - **Mini calculator** inline: slider "Your monthly EB bill" (₹500–₹15,000) → live result: system size, net cost after subsidy, monthly saving. Button: *"See my full estimate"*.
   - Secondary: *"Or WhatsApp us a photo of your EB bill"*.
   - Proof line under CTA: *"[500+] homes and [80+] businesses powered since [2015]"*.
   - Image: real Renomax rooftop in Coimbatore (placeholder until photos arrive).
2. **Choose your property:** Homes / Shops & offices / Factories & industries, each with one benefit and a link.
3. **Numbers strip:** years · MW installed · homes · businesses · ₹ subsidy filed.
4. **What it costs (honest prices):** 3 kW / 5 kW / 10 kW cards: price, subsidy, you pay, saving per month, payback, EMI from. Note: *"Final price after a free site visit."*
5. **Subsidy eligibility checker:** 4 taps → result → *"We'll file it for you, free"* → phone.
6. **How it works (we handle everything):** 1 Free energy check (data logger) → 2 Design you can see → 3 Installation in 2–3 days + approvals and subsidy → 4 Monitor and maintain.
7. **Why Renomax:** founders' story (father-son, 35 years), measured not guessed, power-cut-proof hybrid systems, local service promise (same-day call). Founder image placeholder (illustration or team-at-work photo until portraits exist).
8. **Recent projects:** 4 cards (photo, area, size, type, monthly saving) → Projects page.
9. **Power cuts? Go hybrid:** short explanation + *"Keep fans, lights, fridge and pump running"* → link to battery section.
10. **Brands we install:** partner logos.
11. **Questions people ask:** 6 FAQs → FAQ page.
12. **Final CTA:** *"Talk to an engineer, not a salesperson."* Callback form (name, phone, best time, Tamil? ) + Call + WhatsApp.

### Solar for Homes `/solar-for-homes/`

1. Hero: *"Solar for your home, with the ₹78,000 subsidy done for you."* + CTA estimate + WhatsApp bill.
2. Price table: 2 / 3 / 4 / 5 / 10 kW (on-grid), hybrid add-on.
3. Full home calculator (same component as the calculator page).
4. Which system is right for me: On-grid / Hybrid / Off-grid in plain words (who it's for, power cuts, battery, price band) → `#systems`.
5. Subsidy summary + eligibility checker.
6. Process with timeline (day 1 visit … day 30 subsidy credited).
7. Warranties and service: panels, inverter, battery, workmanship, structure; AMC and cleaning.
8. Home projects.
9. Home FAQs.
10. Final CTA.

### Solar for Business `/solar-for-business/`

1. Hero: *"Cut factory power costs by [40–60]% with a plant that pays for itself in [3–4] years."* Segments: textile mills, foundries, engineering units, hospitals, schools, hotels, shops.
2. ROI calculator: monthly bill, connection type (LT/HT), roof/land, shifts → plant size, cost, annual saving, payback, depreciation benefit, 25-year saving → *"Get a one-page summary for your management"* (name, phone, company, email).
3. Ways to pay: own it (CAPEX), bank loan, **[pay-per-unit / RESCO — confirm offered]**.
4. Case studies: 3 industrial/commercial (kW, units per year, saving, payback, photo).
5. Free 7-day load study offer (data logger).
6. Rules made simple: net/gross metering, HT/LT, what Renomax files.
7. Monitoring and O&M: dashboard screenshot placeholder, response times, cleaning schedule, generation report.
8. Client logos (placeholder; hide until supplied).
9. Business FAQs.
10. B2B enquiry form + direct engineer line.

### Cost & Subsidy `/solar-cost-and-subsidy/`

1. Hero: *"What does rooftop solar cost in Coimbatore? Straight answers."*
2. Price table by size and system type.
3. PM Surya Ghar explained: amounts (₹30,000/kW up to 2 kW, ₹18,000 for the 3rd kW, max ₹78,000 **[verify]**), who qualifies, DCR panels, timeline.
4. Eligibility checker.
5. Documents checklist (EB bill, Aadhaar, property proof, bank details, photo) with *"We collect and upload these for you"*.
6. Step-by-step: who does what, how long.
7. EMI and loans: example EMI, partner banks **[placeholder]**.
8. Cost FAQs.
9. CTA.

### Savings Calculator `/solar-calculator/`

Tabs: **Home** / **Business**. Full calculator with explanation of assumptions (units per kW per day, tariff, subsidy). Result → WhatsApp report or callback. Shareable via URL parameters with **only** non-personal values (bill amount, type) so WhatsApp links can pre-fill it.

### Projects `/projects/`

Filter chips: All / Homes / Commercial / Industrial. Cards: photo, area, size, system type, year, saving. v2: map of Coimbatore by area + *"Visit a working system near you"*.

### About `/about/`

Story (founders, why they started), the measured-not-guessed method, team at work, certifications and registrations **[placeholder]**, partners, service area (Coimbatore, Tiruppur, Pollachi, Erode, Mettupalayam, Palladam **[confirm]**), office address and map.

### FAQ `/faq/`

Groups: Cost & subsidy · Choosing a system · Installation · Power cuts & batteries · Maintenance & warranty · Business & industry. Built with FAQPage schema.

### Contact `/contact/`

Top of page: tappable phone numbers, WhatsApp, hours, address with *"Get directions"*. Callback form with time choice. Map at street level. Office photo placeholder.

---

## 3. Lead tools (v1) — behaviour

| Tool | Steps | Free result shown | Then ask | Fields stored |
|---|---|---|---|---|
| Home calculator | Bill slider → (optional) pincode, system type | Size, cost, subsidy, net cost, monthly saving, payback, EMI, 25-year saving | "Send detailed report on WhatsApp" | name, phone, bill, size, pincode, type, source |
| Subsidy checker | 4 taps: own house? own EB connection? roof type? bill range | Eligible / likely eligible / not eligible + amount | "We'll file it for you, free" | name, phone, answers, source |
| WhatsApp your bill | One button | — | Opens WhatsApp with prefilled text | (WhatsApp chat) |
| Callback | Name, phone, best time, Tamil? | — | Single step | name, phone, time, language, page |
| Energy audit / load study | Name, phone, property type, approx. bill, (business name, sanctioned load) | — | Single step | all listed |
| Business ROI | Bill, connection, roof/land, shifts | Size, cost, annual saving, payback, AD benefit, 25-year saving | "Get a one-page summary" | name, phone, company, email, inputs |

**After submit:** inline success state + redirect to `/thank-you/` with *"[Name] from Renomax will call you within 2 working hours (Mon–Sat, 9–6)."* and a WhatsApp button.

**Errors:** field-level messages in plain words (*"Please enter a 10-digit mobile number"*), form keeps entered values, offline/failed send shows *"Couldn't send. Call us on … or WhatsApp us"*.

**Spam:** honeypot field + time-to-submit check. No CAPTCHA.

**Lead delivery (to decide):** form service (e.g., Web3Forms / Formspree / Netlify Forms) → email to info@ + Google Sheet via Apps Script. WhatsApp alerts to the team can come later via WhatsApp Business API.

**Analytics events:** calculator_used, estimate_shown, lead_submitted (by tool), whatsapp_click, call_click.

---

## 4. Calculator logic (placeholders, all in one data file)

- Generation in Coimbatore: **4.0 units per kW per day** (~120/month).
- Effective tariff: homes **₹6.5/unit**, commercial **₹9.0/unit**, industrial **₹8.0/unit**.
- Size = monthly units ÷ 120, rounded to 0.5 kW (homes capped 1–10 kW; business 10–500 kW).
- Price per kW (on-grid, incl. GST): 1–3 kW ₹62,000 · 4–10 kW ₹57,000 · business ₹42,000 (≥100 kW ₹38,000). Hybrid adds ₹25,000/kW incl. battery.
- Subsidy (homes): ₹30,000/kW for first 2 kW, ₹18,000 for 3rd kW, max ₹78,000.
- EMI: 7% p.a. for 7 years, 10% down payment.
- Business depreciation: 40% in year one at 25% tax rate (benefit = cost × 0.40 × 0.25) — **CA must confirm**.
- Saving shown as a range (±10%) with *"Estimate only. Exact figures after a free site visit."*

---

## 5. Technical plan

- **Astro** static site, plain CSS with design tokens, vanilla TypeScript for interactive parts. No jQuery, sliders or page builders.
- Fonts: Montserrat + Inter, self-hosted, subset, `font-display: swap`.
- Images: AVIF/WebP, responsive sizes, lazy below the fold, explicit dimensions (no layout shift). No autoplay video.
- Budgets: JavaScript < 40 KB per page, LCP < 2.0 s on 4G, Lighthouse 95+ in all four categories, CLS < 0.05.
- SEO: unique titles and descriptions ("Solar Panel Installation in Coimbatore | Renomax Energy"), one H1 per page, LocalBusiness schema (address, hours, phones, geo), FAQPage schema, Open Graph 1200×630, XML sitemap, robots.txt, 301 redirects above.
- Accessibility: WCAG 2.2 AA, 18 px body, 48 px targets, visible focus, labelled fields, reduced-motion support.
- Content: all copy, prices and projects in `src/data/site.json` so updates and a Tamil version don't touch layout.
- Hosting: static files can go on the client's Hostinger plan, or Netlify / Cloudflare Pages (free, faster, easy redirects) — **to decide**.

---

## 6. Build order

1. Visual direction from the brand book (design approval gate).
2. Home page (mobile and desktop) → approval.
3. Shared components: header, sticky bar, footer, calculator, checker, forms.
4. Homes, Business, Cost & Subsidy, Calculator pages.
5. Projects, About, FAQ, Contact, Thank you, Privacy, 404.
6. SEO, redirects, analytics, form delivery.
7. Audit (performance, accessibility, responsive) and polish.
8. Replace placeholders with client data → launch.
