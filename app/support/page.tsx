import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/button";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Support",
  description: `Get help with ${site.name} — contact us or request tester access.`,
};

const links = [
  { label: "Frequently asked questions", href: "/#faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Delete your account", href: "/delete-account" },
];

export default function SupportPage() {
  return (
    <div className="bg-water">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Support</h1>
        <p className="mt-4 text-lg text-ink-soft">
          We&rsquo;re here to help vendors and customers get the most out of {site.name}.
        </p>

        <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-7">
          <h2 className="text-lg font-semibold text-ink">Email us</h2>
          <p className="mt-2 text-[15px] text-ink-soft">
            Reach the team at{" "}
            <a href={`mailto:${site.supportEmail}`} className="font-medium text-brand-600 underline">
              {site.supportEmail}
            </a>
            . We usually reply within 1&ndash;2 business days.
          </p>
          <p className="mt-3 text-[15px] text-ink-soft">To help us resolve things quickly, include:</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-ink-soft">
            <li>Your registered mobile number</li>
            <li>Whether you use ThanniCan as a vendor or a customer</li>
            <li>A short description (and a screenshot, if relevant)</li>
          </ul>
          <div className="mt-6">
            <Button href={`mailto:${site.supportEmail}`}>Email support</Button>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-7">
          <h2 className="text-lg font-semibold text-ink">Request tester access</h2>
          <p className="mt-2 text-[15px] text-ink-soft">
            {site.name} is currently in testing on Google Play. Email us and we&rsquo;ll send you the
            opt-in link to join the tester program.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-7">
          <h2 className="text-lg font-semibold text-ink">Helpful links</h2>
          <ul className="mt-3 space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[15px] text-brand-600 underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
