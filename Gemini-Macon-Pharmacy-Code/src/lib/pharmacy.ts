export const PHARMACY = {
  name: "Macon Pharmacy",
  tagline: "Independent Community Pharmacy in Westside Macon",
  pharmacistName: "Vijay Patel, RPh",
  pharmacistRole: "Pharmacist",
  addressLine1: "4683 Log Cabin Dr.",
  addressLine2: "Macon, GA 31204",
  fullAddress: "4683 Log Cabin Dr., Macon, GA 31204",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=4683+Log+Cabin+Dr+Macon+GA+31204",
  googleReviewsUrl:
    "https://www.google.com/search?q=Macon+Pharmacy+4683+Log+Cabin+Dr+Macon+GA+reviews",
  phoneDisplay: "(478) 812-8980",
  phoneHref: "tel:+14788128980",
  faxDisplay: "(478) 812-8983",
  hoursShort: "Mon–Fri: 8:00 AM – 6:00 PM",
  hoursWeekend: "Sat & Sun: Closed",
  hoursFull: "Monday – Friday: 8:00 AM – 6:00 PM | Saturday & Sunday: Closed",
  // Replace these placeholders with verified credentials before publishing:
  npi: "[Add Verified NPI]",
  ncpdp: "[Add Verified NCPDP]",
  // Optional: once you have a HIPAA-compliant refill portal (RxLocal, PioneerRx, etc.), add its URL here:
  refillPortalUrl: "",
  domain: "https://maconpharmacy.com",
} as const;

export const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/special-offers", label: "Special Offers" },
  { href: "/doctors", label: "Local Doctors" },
  { href: "/about", label: "About Us" },
  { href: "/medicine-lookup", label: "Medicine Lookup" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "prescriptions-transfers",
    title: "Prescription Filling & Fast Transfers",
    summary:
      "We keep thousands of the medications most frequently prescribed across Middle Georgia in stock—and handle every step of moving your prescriptions from another pharmacy.",
    details: [
      "Fast turnaround for new prescriptions and refills with phone notification when ready.",
      "Seamless transfers from national chains or mail-order pharmacies—just call us or submit a callback request.",
      "Special-order medications processed quickly, typically within 24 to 48 hours.",
    ],
  },
  {
    id: "free-delivery",
    title: "Free Local Pickup & Delivery",
    summary:
      "Skip the waiting room and long drive-thru lines. Macon Pharmacy offers complimentary local pickup and delivery for patients in Macon and Middle Georgia.",
    details: [
      "Convenient in-store pickup on Log Cabin Drive in Westside Macon.",
      "Free local delivery directly to your home or workplace—call the pharmacy to confirm delivery scheduling in your area.",
      "Reliable, on-time coordination so you never miss a daily dose.",
    ],
  },
  {
    id: "insurance-cash-savings",
    title: "Insurance & Cash-Price Savings",
    summary:
      "Whether you use health insurance or pay out of pocket, our team works to lower the cost of your prescription and over-the-counter medications.",
    details: [
      "Most major prescription insurance plans accepted, including Family PACT.",
      "Transparent upfront co-pay checks before we fill your prescription.",
      "Competitive cash pricing and pharmacist-guided generic alternatives when you pay without insurance.",
    ],
  },
  {
    id: "medicare-part-d",
    title: "Medicare Part D Plan Reviews",
    summary:
      "Annual Medicare Part D formularies shift every year. Sit down with our pharmacy team to review your current medications and find lower-cost coverage options.",
    details: [
      "Side-by-side medication reviews ahead of Open Enrollment.",
      "Identify preferred tiers, therapeutic alternatives, and potential out-of-pocket savings.",
      "Plain-language guidance from a pharmacist who knows your full medication list.",
    ],
  },
  {
    id: "low-thc-medical-cannabis",
    title: "Georgia Low-THC Oil Dispensing",
    summary:
      "Access authorized Georgia Low-THC medical cannabis products in a professional, private community pharmacy setting.",
    details: [
      "Available to qualified patients presenting a valid Georgia Low-THC Oil Registry Card and photo ID.",
      "Private, pharmacist-led product guidance and dosing questions answered directly.",
      "Call (478) 812-8980 ahead of your visit to confirm current product availability.",
    ],
  },
  {
    id: "counseling-otc",
    title: "Personal Counseling & Over-the-Counter Care",
    summary:
      "Every prescription comes with clear, accessible guidance from your pharmacist—plus curated over-the-counter medications and wellness essentials.",
    details: [
      "Proactive checks for drug interactions and clear explanations of potential side effects.",
      "Direct access to Vijay Patel, RPh—no endless phone trees or call centers.",
      "Curated OTC remedies, diabetic supplies, and professional-grade wellness products.",
    ],
  },
] as const;

export const SPECIAL_OFFERS = [
  {
    id: "embrace-diabetic-kit",
    category: "Diabetic Care",
    title: "Embrace Diabetic Kits",
    price: "$30.00*",
    priceNote: "Complete starter bundle",
    description:
      "An affordable all-in-one blood glucose monitoring kit stocked right here in Westside Macon so cash-paying patients can test reliably without paying inflated retail markups.",
    included: [
      "One (1) Embrace Blood Glucose Meter",
      "One (1) Box of Embrace Blood Glucose Test Strips (50 Count)",
      "One (1) Box of Embrace Sterile Lancets (100 Count)",
    ],
    footnote:
      "*For cash-paying customers only. Cannot be combined with any other discounts or special offers.",
  },
  {
    id: "ananda-cbd-chews",
    category: "Professional Wellness",
    title: "Ananda Professional CBD Fruit Chews",
    price: "$40.00",
    priceNote: "Per 30-count container",
    description:
      "A patient favorite formulated with pharmacy-grade Broad Spectrum Hemp Extract—never CBD isolate—for those who prefer an easy-to-take chew over tinctures or softgels.",
    included: [
      "15mg cannabinoids per fruit chew (30-count child-resistant container)",
      "Available in Strawberry, Blueberry, and Mango",
      "THC-free, vegan, and gluten-free",
      "Made with organic sugar—no high fructose corn syrup",
    ],
    footnote:
      "Ask our pharmacist in store if you have questions about how CBD products may interact with your current medications.",
  },
] as const;

export const FAQS = [
  {
    question: "How do I pay for my prescriptions?",
    answer:
      "You can pay for your prescriptions with health insurance or cash. Macon Pharmacy accepts most major insurance plans, and for cash-paying customers we actively look for ways to keep both prescription and over-the-counter costs low.",
  },
  {
    question: "How do I refill a prescription or send a new one?",
    answer:
      "The fastest way is to call us directly at (478) 812-8980 during pharmacy hours (Monday–Friday, 8:00 AM – 6:00 PM) or ask your doctor's office to e-prescribe or fax to (478) 812-8983. You can also submit a HIPAA-safe callback request on our Contact page and our staff will call you back to confirm details.",
  },
  {
    question: "What medications does Macon Pharmacy keep in stock?",
    answer:
      "We stock thousands of the medications most frequently prescribed by Middle Georgia physicians and specialists. Stop by or call us to verify whether your medication is on the shelf. If we need to place a special order, most medications arrive within 24 to 48 hours.",
  },
  {
    question:
      "If I have prescriptions with refills at another pharmacy, can I transfer them to Macon Pharmacy?",
    answer:
      "Yes. As long as your prescription has valid remaining refills and we carry or can order the medication, we will handle the transfer for you. Give us a call at (478) 812-8980 or request a transfer callback on our Contact page—you do not have to call your old pharmacy yourself.",
  },
  {
    question: "Can I use my prescription insurance card at Macon Pharmacy?",
    answer:
      "Yes. We accept Family PACT and most major health and prescription insurance plans. Bring your insurance card (or a clear copy) along with your prescription, and we will verify coverage and let you know your exact co-pay before filling.",
  },
  {
    question: "Do you offer delivery?",
    answer:
      "Yes—Macon Pharmacy offers free local pickup and delivery. Call (478) 812-8980 to set up delivery for your prescriptions and check our daily delivery routes in Macon and surrounding Middle Georgia areas.",
  },
] as const;
