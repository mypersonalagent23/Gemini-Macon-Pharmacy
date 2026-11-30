# Macon Pharmacy Website (Next.js App Router + Vercel)

Production-ready multi-page website for **Macon Pharmacy** (`4683 Log Cabin Dr., Macon, GA 31204`) built with **Next.js 16 (App Router + TypeScript)** and styled directly to the Macon Pharmacy logo palette (Macon Crimson `#A30B0E` & Heritage Blue `#1A428A`).

## Pages Included (11 Clean SEO Routes)
- `/` — Home
- `/services` — Pharmacy Services
- `/special-offers` — In-Store Special Offers
- `/doctors` — Local Doctors & Prescribers (with 1-click Copy buttons)
- `/about` — About Us & Vijay Patel, RPh
- `/medicine-lookup` — Medicine Lookup Resources
- `/faqs` — Frequently Asked Questions
- `/contact` — Contact, Refills & HIPAA-Conscious Callback Form
- `/anti-steering` — GPA Anti-Steering Notice
- `/privacy` — Privacy & HIPAA Policy
- `/ada` — ADA Accessibility Compliance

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

1. **Add verified NPI & NCPDP numbers:** Open `src/lib/pharmacy.ts` and replace `[Add Verified NPI]` and `[Add Verified NCPDP]`.
2. **Add real photography:** Place `storefront.jpg` and `vijay-patel.jpg` inside `public/images/` and swap the placeholder slots in `src/app/page.tsx` and `src/app/about/page.tsx` with `next/image`.
3. **Connect the callback form (optional):** Wire `src/components/CallbackForm.tsx` to a lightweight email route (e.g., Resend or Formspree) for non-PHI callback notifications, or paste a HIPAA-compliant refill portal link (such as RxLocal or PioneerRx) into `refillPortalUrl` in `src/lib/pharmacy.ts`.
