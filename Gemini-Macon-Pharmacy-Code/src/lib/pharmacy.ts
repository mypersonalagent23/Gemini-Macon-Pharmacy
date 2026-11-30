export const PHARMACY = {
  name: "Macon Pharmacy",
  pharmacistName: "Vijay Patel",
  pharmacistRole: "Pharmacist",
  addressLine1: "4683 Log Cabin Dr.",
  addressLine2: "Macon, GA 31204",
  fullAddress: "4683 Log Cabin Dr., Macon, GA 31204",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=4683+Log+Cabin+Dr+Macon+GA+31204",
  phoneDisplay: "(478) 812-8980",
  phoneHref: "tel:+14788128980",
  faxDisplay: "(478) 812-8983",
  hoursWeekday: "Monday–Friday",
  hoursWeekdayTime: "8:00 am–6:00 pm",
  hoursWeekend: "Saturday–Sunday",
  hoursWeekendTime: "Closed",
  hoursShort: "Monday–Friday: 8:00 am–6:00 pm",
  hoursWeekendLine: "Saturday–Sunday: Closed",
  domain: "https://maconpharmacy.com",
  medicationLookupUrl: "https://medlineplus.gov/druginformation.html",
  drugsComLookupUrl: "https://www.drugs.com/",
} as const;

export type NavChild = { href: string; label: string };

export type NavItem = {
  label: string;
  href?: string;
  match: readonly string[];
  children?: readonly NavChild[];
};

export const PRIMARY_NAV: readonly NavItem[] = [
  {
    label: "Services",
    href: "/services",
    match: ["/services", "/insurance-medicare"],
    children: [
      { href: "/services", label: "All Services" },
      { href: "/services/delivery", label: "Free Delivery" },
      { href: "/insurance-medicare", label: "Insurance & Medicare" },
    ],
  },
  {
    label: "About Us",
    href: "/about-us",
    match: ["/about-us"],
  },
  {
    label: "Patient Resources",
    match: [
      "/frequently-asked-questions",
      "/medicine-lookup",
      "/news-updates",
      "/special-offers",
    ],
    children: [
      { href: "/frequently-asked-questions", label: "FAQs" },
      { href: "/medicine-lookup", label: "Medication Information" },
    ],
  },
  {
    label: "Visit & Contact",
    href: "/contact-us",
    match: ["/contact-us"],
  },
];

export function isNavActive(pathname: string, match: readonly string[]) {
  return match.some(
    (href) => pathname === href || pathname.startsWith(`${href}/`),
  );
}

export type SiteAction = {
  label: string;
  href: string;
};

export const SERVICES: readonly {
  id: string;
  title: string;
  summary: string;
  actions: readonly SiteAction[];
}[] = [
  {
    id: "prescription-services",
    title: "Prescription Services",
    summary:
      "Get help filling a prescription, requesting a refill, or moving eligible prescriptions from another pharmacy.",
    actions: [
      { label: "Refill a Prescription", href: "/refill" },
      { label: "Transfer to Us", href: "/transfer" },
    ],
  },
  {
    id: "free-pickup-delivery",
    title: "Free Pickup & Delivery",
    summary:
      "Ask about our free pickup and delivery service, availability at your address, and how to arrange your order.",
    actions: [{ label: "Delivery Information", href: "/services/delivery" }],
  },
  {
    id: "medication-management",
    title: "Medication Management",
    summary:
      "Questions about your medication instructions or keeping track of your prescriptions? Speak with our pharmacist for help understanding your medicines and managing your routine.",
    actions: [
      { label: "Talk With Our Pharmacist", href: PHARMACY.phoneHref },
    ],
  },
  {
    id: "over-the-counter",
    title: "Over-the-Counter Products",
    summary:
      "Get help choosing from available nonprescription medicines and everyday health products. Ask our pharmacist which options may be appropriate for you.",
    actions: [{ label: "Call With a Question", href: PHARMACY.phoneHref }],
  },
  {
    id: "diabetes-supplies",
    title: "Diabetes Supplies",
    summary:
      "Ask about available blood glucose meters, test strips, lancets, and other diabetes supplies. Our team can help you check product availability.",
    actions: [{ label: "Ask About Availability", href: PHARMACY.phoneHref }],
  },
  {
    id: "insurance-medicare",
    title: "Insurance & Medicare Support",
    summary:
      "Get help checking prescription coverage, understanding payment options, and asking about Medicare Part D reviews.",
    actions: [{ label: "Insurance & Medicare", href: "/insurance-medicare" }],
  },
  {
    id: "medical-cannabis-cbd",
    title: "Medical Cannabis & CBD",
    summary:
      "Speak with our pharmacist about our medical cannabis and CBD offerings. We can explain current product availability and any requirements that may apply.",
    actions: [{ label: "Ask Our Pharmacist", href: PHARMACY.phoneHref }],
  },
];

export const BENEFITS = [
  {
    title: "Talk with your pharmacist",
    copy: "Get answers to your medication questions from someone you can speak with directly.",
    href: "/about-us",
  },
  {
    title: "Free prescription delivery",
    copy: "Ask about free delivery to your address and how to arrange your next prescription order.",
    href: "/services/delivery",
  },
  {
    title: "Help with insurance and costs",
    copy: "Whether you use insurance or pay cash, talk with our team about your prescription options.",
    href: "/insurance-medicare",
  },
] as const;

export const DELIVERY_STEPS = [
  {
    title: "Contact the pharmacy.",
    copy: "Tell us you're interested in delivery.",
  },
  {
    title: "Confirm the details.",
    copy: "Ask about service availability, scheduling, and your order.",
  },
  {
    title: "Arrange your delivery.",
    copy: "Our team will explain the next steps.",
  },
] as const;

export const TRANSFER_STEPS = [
  {
    title: "Tell us where you fill your prescriptions",
    copy: "Have your current pharmacy's name and contact information available.",
  },
  {
    title: "Let us review your request",
    copy: "We'll check the details and let you know if additional information is needed.",
  },
  {
    title: "Confirm your next steps",
    copy: "Our team will explain arrangements for filling your eligible prescriptions.",
  },
] as const;
