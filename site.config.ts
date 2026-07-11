/**
 * Central site configuration — edit these two values once you confirm them.
 * Everything (SEO metadata, footer, legal pages, mailto links) reads from here.
 */
export const site = {
  name: "ThanniCan",
  tagline: "Daily water-can delivery, locally owned",
  description:
    "ThanniCan is the all-in-one app for water-can delivery businesses and their customers — daily and recurring orders, delivery routes, digital khata, invoices and payments, in your language.",
  company: "Innovait Systems",

  // TODO: confirm these two — used across metadata, footer and legal pages.
  url: "https://thannican.com",
  supportEmail: "support@innovait-systems.com",

  // Android app (Google Play). Package is fixed by the published app.
  androidPackage: "com.innovait.thannican",
  // Internal testing for now — swap to the public Play listing URL when live.
  playStoreUrl: "",

  locationLegal: "Chennai, Tamil Nadu, India",
  lastUpdated: "11 July 2026",
} as const;

export const nav = [
  { label: "Features", href: "/#features" },
  { label: "For vendors", href: "/#vendors" },
  { label: "For customers", href: "/#customers" },
  { label: "FAQ", href: "/#faq" },
  { label: "Support", href: "/support" },
] as const;
