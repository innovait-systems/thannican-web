import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms for using the ${site.name} app and service.`,
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated={site.lastUpdated}
      intro={`These terms govern your use of the ${site.name} app and service, provided by ${site.company}. By using ${site.name}, you agree to them.`}
    >
      <h2>1. The service</h2>
      <p>
        {site.name} is a software platform that helps water-can delivery businesses (&ldquo;vendors&rdquo;)
        manage orders, deliveries, billing and payments, and helps customers order from them. We
        provide the software; we do not produce, sell or deliver water ourselves.
      </p>

      <h2>2. Accounts &amp; eligibility</h2>
      <ul>
        <li>You must be 18 or older and provide accurate information.</li>
        <li>You are responsible for activity on your account and for keeping access to your phone number secure.</li>
        <li>You may not use the service for unlawful purposes or in violation of these terms.</li>
      </ul>

      <h2>3. Vendor responsibilities</h2>
      <ul>
        <li>Keep listings, prices and availability accurate.</li>
        <li>Fulfil accepted orders and handle deliveries you commit to.</li>
        <li>
          Ensure the water and packaging you supply meet all applicable quality, safety and licensing
          requirements. Product quality and delivery are the vendor&rsquo;s responsibility, not{" "}
          {site.company}&rsquo;s.
        </li>
      </ul>

      <h2>4. Customer responsibilities</h2>
      <ul>
        <li>Provide accurate order details and delivery addresses.</li>
        <li>Pay for orders and settle outstanding balances with your vendor.</li>
      </ul>

      <h2>5. Payments &amp; khata</h2>
      <p>
        Payments for orders are between customers and vendors. {site.name} may record balances,
        collections and statements to help both sides keep accurate accounts, and may use a
        third-party processor for online payments. Any subscription fees for vendor plans will be
        shown in the app before you subscribe.
      </p>

      <h2>6. Acceptable use</h2>
      <p>
        Do not misuse the service — including attempting to disrupt it, access it without
        authorisation, upload unlawful content, or infringe others&rsquo; rights.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        The {site.name} app, brand and content are owned by {site.company} and protected by law. You
        may not copy, modify or redistribute them without permission.
      </p>

      <h2>8. Disclaimers</h2>
      <p>
        The service is provided &ldquo;as is&rdquo; without warranties of any kind. We do not warrant
        that it will be uninterrupted or error-free, and we are not responsible for the quality,
        safety or timeliness of water or deliveries provided by vendors.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {site.company} will not be liable for indirect,
        incidental or consequential damages arising from your use of the service.
      </p>

      <h2>10. Termination</h2>
      <p>
        You may stop using the service at any time and request account deletion. We may suspend or
        terminate access for violations of these terms or misuse of the service.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of India, and disputes are subject to the courts of{" "}
        {site.locationLegal}.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
      </p>
    </LegalLayout>
  );
}
