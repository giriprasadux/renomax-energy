# Product

<!-- impeccable:product-schema 1 -->

> Facts marked **[assumed]** were inferred from the brief, the current website and the brand book because the user asked to proceed with placeholders and confirm later. Verify each before launch (see docs/04-client-inputs.md).

## Platform

web

## Stack

Delegated: **Astro (static output)** with plain CSS (custom properties) and small vanilla TypeScript islands for the calculators, quiz and forms. Chosen because the user asked for a fast custom site (the current WordPress build loads 104 files and a 3.3 MB video): Astro ships zero JavaScript by default, produces plain HTML that any host can serve (including the client's existing Hostinger plan), and keeps multi-page content in components and one data file. Forms post to a third-party form endpoint + Google Sheet (provider undecided).

## Users

- **Homeowners, 35–65, Coimbatore and nearby towns.** Own an independent house with a concrete terrace; pay a bimonthly TNPDCL (EB) bill they feel is too high; worried about power cuts. Read mostly on a phone, prefer a phone call or WhatsApp over forms, distrust pushy sales. Decision is often made with a spouse or grown children. Job: find out what solar costs *after subsidy*, what it saves, and whether this installer can be trusted.
- **Commercial owners** (shops, offices, hospitals, schools, hotels): same questions plus downtime, roof use, and monthly cash flow.
- **Industrial decision-makers** (textile mills, foundries, pump and motor makers, knitwear units in Coimbatore/Tiruppur): owner, ops head or plant engineer evaluating a 50–500 kW plant. Need payback, tax benefit, generation guarantee, O&M terms and proof of similar plants, in a form they can forward to management or a bank.

## Product Purpose

The website exists to turn visitors into qualified phone/WhatsApp conversations for Renomax Energy's solar installations. Success = more qualified leads per month (with bill size, segment and location attached), more calls and WhatsApp chats, and visitors who arrive at the first call already trusting Renomax and understanding the cost.

## Positioning

- Local, family-run EPC installer from Singanallur, Coimbatore, founded by a father-son team with 35 years' combined experience in electrical utility work and PV design.
- **Measures before it recommends**: sizes systems from a data-logger energy study, not a guess from the bill.
- **Hybrid and battery specialists**: designs systems that keep homes and businesses running through power cuts, not only grid-tied savings.
- Handles everything: design, installation, DISCOM/net-meter approvals, PM Surya Ghar subsidy paperwork, monitoring and after-care.

## Operating Context

- Buyers compare 2–4 installers and usually get quotes from SolarSquare-style national brands and local contractors.
- The TNPDCL bimonthly EB bill is the document every homeowner has; PM Surya Ghar Muft Bijli Yojana subsidy (national portal, registered vendors, DCR panels) drives residential decisions.
- Commercial/industrial buyers think in monthly bill, sanctioned load, HT/LT connection, day-shift load, payback and accelerated depreciation.
- Renomax team works Mon–Sat, 9 am–6 pm; leads are handled by phone and WhatsApp.

## Capabilities and Constraints

- System types: on-grid (net metering), hybrid (grid + battery), off-grid. Hybrid inverters 1–10 kVA single-phase, 10–250 kVA three-phase; off-grid 1–10 kVA. Rooftop and ground-mounted.
- Services: energy estimation with data logger, 3D design, installation, approvals, subsidy filing, remote monitoring, after-care (same-day call or callback within 36 hours).
- Partners on current site: Statcon Energia (distributor); SolarEdge, Fronius, Enphase, Canadian Solar, RenewSys.
- Lead strategies for launch (docs/02-lead-strategies.md): savings calculator, subsidy eligibility checker, WhatsApp-your-EB-bill, callback with time choice, free energy audit / 7-day load study, C&I ROI calculator with management summary, sticky mobile Call/WhatsApp/Estimate bar.
- Pricing is shown openly (user decision). All prices, subsidy amounts, EMI rates and tax figures live in one data file so they can be updated without design changes.
- **Undecided:** form/lead provider; hosting target; whether RESCO/OPEX is offered; Tamil language version; registered-vendor status on the PM Surya Ghar portal **[assumed yes]**.

## Brand Commitments

- Name: RENOMAX ENERGY. Logo: an "R" with a lightning bolt (References/RENOMAX ENERGY Logo with Lightning Bolt.png).
- Brand book (References/RENOMAX_Energy_Brand_Identity_Proposal.pdf) is binding: Primary Blue #0A3D91, Energy Green #72C12C, Clean White #FFFFFF, Slate Gray #6B7280; Montserrat for headings, Inter for body; real and meaningful imagery, clean geometry, bold blue-to-green gradients, simple line icons.
- Brand values: trust, reliability, sustainability, innovation, long-term partnership. Tagline in the brand book: "Powering a Sustainable Tomorrow".
- Client likes solarsquare.in: plain promises, rating near the CTA, segment chooser, savings calculator, step-by-step "we handle everything", bill-drop proof, deep FAQ.
- **Standing preference (user, 2026-12-06): a professional, conventional solar-company look**, not concept or themed directions. Quality bar: solarsquare.in plus References/Website landing page.png (airy sky tones, clean large headings, white space, rounded cards).
- Voice: plain, warm, honest, local. Rupees and "units on your EB bill", not jargon.

## Evidence on Hand

- Real: contact details (2 phones, 2 emails, Singanallur address, hours), founder fact (father-son, 35 years combined), process, product ranges, partner brands, 2022 FAQ price ranges (₹45–75k/kWp on-grid, ₹60–85k/kWp hybrid), 3–7 year payback, 2–3 day residential install, bank loans, 1-year workmanship warranty.
- Client will supply: real project photos and business numbers (years, kW installed, homes and factories served).
- **Not available, must not be fabricated in production:** Google reviews, testimonials, founder photos, certifications/empanelment details, client logos. The draft uses clearly-marked placeholders that must be replaced or removed before launch.
- Do not reuse current-site images (Shutterstock, Behance and another company's diagram files).

## Product Principles

1. **Answer the money question first.** Cost after subsidy, monthly saving, payback and EMI appear before any request for contact details.
2. **Give value before asking.** Every lead tool shows a useful result first and asks for a phone number only to send more.
3. **Prove, don't claim.** Real local projects, real numbers and the measured-not-guessed method replace adjectives.
4. **One tap to a human.** Call and WhatsApp are always within reach, especially on phones.
5. **Respect the visitor.** No auto-popups, fake urgency, or required email for homeowners.

## Accessibility & Inclusion

Audience is 35+ and largely on phones: WCAG 2.2 AA minimum, body text at least 17–18 px, high contrast (brand green is an accent only; never white text on #72C12C), tap targets at least 48 px, no information conveyed by motion, respects reduced motion. English at launch; Tamil version is a likely follow-up, so copy must stay in the data file and layouts must tolerate longer Tamil strings.
