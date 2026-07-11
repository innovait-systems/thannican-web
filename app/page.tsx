import Image from "next/image";
import { Button } from "@/components/button";
import { site } from "@/site.config";

/* ---------------------------------- data --------------------------------- */

const features = [
  {
    title: "Daily & recurring orders",
    body: "Set up once and let standing orders roll out automatically every day, with easy skips and one-off additions.",
    icon: "calendar",
  },
  {
    title: "Delivery management",
    body: "Organise the day's deliveries, mark drops as done, and keep drivers moving with a focused delivery view.",
    icon: "truck",
  },
  {
    title: "Digital khata & statements",
    body: "Every can, payment and balance tracked per customer, with clean monthly statements they can trust.",
    icon: "book",
  },
  {
    title: "Flexible payments",
    body: "Cash on delivery, UPI, advances and credit limits — record collections and settle balances in seconds.",
    icon: "wallet",
  },
  {
    title: "GST invoices & receipts",
    body: "Generate itemised invoices and shareable PDF receipts for orders and statements automatically.",
    icon: "receipt",
  },
  {
    title: "Local discovery",
    body: "Customers find trusted water-can suppliers near them and start ordering in a couple of taps.",
    icon: "pin",
  },
  {
    title: "Inventory & stock",
    body: "Track cans in and out so you always know what's available before you promise a delivery.",
    icon: "box",
  },
  {
    title: "In your language",
    body: "Available across 12 Indian languages, so every vendor and customer feels at home.",
    icon: "globe",
  },
];

const vendorPoints = [
  "Onboard in minutes and add your products and price list",
  "Import customers or let them find you on the map",
  "Auto-generate the day's orders from recurring plans",
  "Collect cash, UPI or on credit — with per-customer khata",
  "Share GST invoices and monthly statements as PDFs",
  "A ~90-day free trial to run your whole business first",
];

const customerPoints = [
  "Discover trusted water-can vendors near you",
  "Order or subscribe for daily / weekly delivery",
  "Track each delivery with a live status timeline",
  "See your running balance and pay in one tap",
  "Download invoices and statements anytime",
  "Rate vendors and reorder your usuals instantly",
];

const steps = [
  {
    n: "01",
    title: "Set up your shop",
    body: "Vendors add products, prices and delivery areas. Customers pick a nearby supplier.",
  },
  {
    n: "02",
    title: "Order & schedule",
    body: "Place one-off orders or standing daily/weekly plans that generate automatically.",
  },
  {
    n: "03",
    title: "Deliver & settle",
    body: "Mark deliveries done, collect payments, and let khata keep every balance straight.",
  },
];

const faqs = [
  {
    q: "What is ThanniCan?",
    a: "ThanniCan is an app for water-can (bubble-top) delivery businesses and their customers. Vendors run daily deliveries, billing and payments; customers order, subscribe and pay — all in one place.",
  },
  {
    q: "Who is it for?",
    a: "Water-can suppliers and distributors who deliver cans to homes and offices, and the customers who order from them.",
  },
  {
    q: "How much does it cost?",
    a: "Vendors start with an extended free trial (around 90 days) to run their entire business before choosing a plan. Ordering as a customer is free.",
  },
  {
    q: "Which languages are supported?",
    a: "ThanniCan works across 12 Indian languages so both vendors and customers can use it comfortably.",
  },
  {
    q: "How do I get the app?",
    a: "ThanniCan is currently in testing on Google Play. Reach out via the Support page to request access to the tester program.",
  },
];

/* --------------------------------- icons --------------------------------- */

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M8 3v3M16 3v3" />
      </>
    ),
    truck: (
      <>
        <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17.5" cy="18" r="1.6" />
      </>
    ),
    book: (
      <>
        <path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z" />
        <path d="M9 8h6M9 12h6" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2.5" />
        <path d="M16 12h3M3 9h18" />
      </>
    ),
    receipt: (
      <>
        <path d="M6 3h12v18l-3-1.6L12 21l-3-1.6L6 21z" />
        <path d="M9 8h6M9 12h6" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    box: (
      <>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </>
    ),
  };
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function Check() {
  return (
    <svg className="mt-0.5 h-5 w-5 flex-none text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

/* -------------------------------- sections ------------------------------- */

function Hero() {
  return (
    <section className="bg-water">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Now in testing on Google Play
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Run your water-can
            <br />
            business, <span className="text-brand-500">the easy way</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">{site.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#get-app">Get the app</Button>
            <Button href="/#vendors" variant="outline">
              I&apos;m a vendor
            </Button>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Free ~90-day trial for vendors · 12 Indian languages
          </p>
        </div>

        <div className="relative mx-auto">
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}

function PhoneMock() {
  return (
    <div className="relative w-[280px]">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-200/40 blur-2xl" />
      <div className="rounded-[2.5rem] border border-ink/10 bg-white p-3 shadow-2xl shadow-brand-900/10">
        <div className="overflow-hidden rounded-[2rem] bg-brand-50">
          <div className="flex items-center gap-3 bg-brand-500 px-5 py-6 text-white">
            <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-xl" />
            <div>
              <p className="text-sm font-bold leading-tight">ThanniCan</p>
              <p className="text-xs text-brand-100">Today&apos;s deliveries</p>
            </div>
          </div>
          <div className="space-y-3 p-4">
            {[
              { name: "Sharma Residence", qty: "2 cans", tag: "On the way" },
              { name: "Green Office Park", qty: "6 cans", tag: "Delivered" },
              { name: "Anand Apartments", qty: "3 cans", tag: "Pending" },
            ].map((row) => (
              <div key={row.name} className="rounded-2xl border border-ink/5 bg-white p-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink">{row.name}</p>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
                    {row.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-soft">{row.qty} · ₹ khata updated</p>
              </div>
            ))}
            <div className="flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white">
              <span className="text-xs">Collected today</span>
              <span className="text-sm font-bold">₹ 4,250</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-ink-soft">{sub}</p>}
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Everything in one app"
        title="Built for the whole water-can journey"
        sub="From the first order to the monthly statement — ThanniCan handles the daily grind so you can focus on customers."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-ink/8 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-brand-900/5">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={f.icon} />
            </div>
            <h3 className="mt-4 font-semibold text-ink">{f.title}</h3>
            <p className="mt-2 text-sm text-ink-soft">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Audience({
  id,
  eyebrow,
  title,
  sub,
  points,
  flip = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  sub: string;
  points: string[];
  flip?: boolean;
}) {
  return (
    <section id={id} className="border-y border-ink/5 bg-water">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div className={flip ? "lg:order-2" : ""}>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-ink-soft">{sub}</p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-ink">
                <Check />
                <span className="text-[15px]">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`flex justify-center ${flip ? "lg:order-1" : ""}`}>
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading eyebrow="How it works" title="Up and running in three steps" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="relative rounded-2xl border border-ink/8 bg-white p-7">
            <span className="text-4xl font-black text-brand-100">{s.n}</span>
            <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GetApp() {
  return (
    <section id="get-app" className="mx-auto max-w-6xl px-5 py-16">
      <div className="overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center text-white sm:px-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Get ThanniCan</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          ThanniCan is rolling out on Google Play through a tester program. Request access and we&apos;ll
          send you the opt-in link.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {site.playStoreUrl ? (
            <Button href={site.playStoreUrl}>Get it on Google Play</Button>
          ) : (
            <Button href="/support">Request tester access</Button>
          )}
          <Button
            href={`mailto:${site.supportEmail}`}
            variant="outline"
            className="!border-white/25 !text-white hover:!bg-white/10"
          >
            Talk to us
          </Button>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" />
      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
              {f.q}
              <span className="text-brand-500 transition-transform group-open:rotate-45">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 text-[15px] text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- page --------------------------------- */

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Audience
        id="vendors"
        eyebrow="For vendors"
        title="Your entire delivery business, organised"
        sub="Stop juggling notebooks and WhatsApp. Run orders, deliveries, khata and payments from one place."
        points={vendorPoints}
      />
      <Audience
        id="customers"
        eyebrow="For customers"
        title="Never run out of drinking water"
        sub="Order from a trusted local supplier, subscribe for regular delivery, and keep your account tidy."
        points={customerPoints}
        flip
      />
      <HowItWorks />
      <GetApp />
      <Faq />
    </>
  );
}
