# Macon Pharmacy Website (Next.js App Router + Vercel)

Production-ready multi-page website for **Macon Pharmacy** (`4683 Log Cabin Dr., Macon, GA 31204`) built with **Next.js 16 (App Router + TypeScript)** and styled directly to the Macon Pharmacy logo palette (Macon Crimson `#A30B0E` & Heritage Blue `#1A428A`).

## Pages
- `/` — Home
- `/services` — All Services
- `/services/delivery` — Free Delivery
- `/insurance-medicare` — Insurance & Medicare
- `/about-us` — About Us
- `/refill` — Refill a Prescription
- `/transfer` — Transfer to Us
- `/frequently-asked-questions` — FAQs
- `/medicine-lookup` — Medication Information
- `/news-updates` — Pharmacy Updates (not in the menu until there is current content)
- `/special-offers` — Special Offers (not in the menu until there is a current offer)
- `/contact-us` — Visit & Contact
- `/privacy`, `/notice-of-privacy-practices`, `/accessibility`, `/terms` — footer notices, awaiting approved documents

Content source: `docs/content-spec.md`. Refill and transfer actions call (478) 812-8980. Do not add a form that collects prescription numbers, medication names, dates of birth, or conditions.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Push to GitHub & Deploy on Vercel

1. Create a new GitHub repository named `Gemini-Macon-Pharmacy-Code` (leave it empty—no README or `.gitignore` needed since they are already included here).
2. In your unzipped project folder, run:

```bash
git init
git add .
git commit -m "Initial commit: Macon Pharmacy Next.js site"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/Gemini-Macon-Pharmacy-Code.git
git push -u origin main
```

3. Go to [vercel.com/new](https://vercel.com/new), import `Gemini-Macon-Pharmacy-Code`, and click **Deploy**. Vercel auto-detects Next.js with zero extra configuration.

## Pre-Launch Checklist (Before Pointing `maconpharmacy.com`)

1. **Approved notices:** Replace the filler markers on Privacy Policy, Notice of Privacy Practices, Accessibility, and Terms of Use with the pharmacy's approved documents.
2. **Storefront photo and pharmacist biography:** The pharmacist portrait is the photo already published on maconpharmacy.com. Add a storefront photo and Vijay Patel's background only after the owner supplies them.
3. **Refill and transfer:** Both actions call `tel:+14788128980` until a real pharmacy workflow is connected. Do not show a successful online submission that does not reach the pharmacy.
