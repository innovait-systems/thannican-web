import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Delete your account",
  description: `How to delete your ${site.name} account and associated data.`,
};

export default function DeleteAccountPage() {
  const subject = encodeURIComponent("Delete my ThanniCan account");
  const body = encodeURIComponent(
    "Please delete my ThanniCan account.\n\nRegistered mobile number: \nName: \nVendor or customer: ",
  );

  return (
    <LegalLayout
      title="Delete your account"
      updated={site.lastUpdated}
      intro={`You can request deletion of your ${site.name} account and personal data at any time.`}
    >
      <h2>How to request deletion</h2>
      <p>
        Email{" "}
        <a href={`mailto:${site.supportEmail}?subject=${subject}&body=${body}`}>
          {site.supportEmail}
        </a>{" "}
        from the email you use, or include your registered mobile number so we can verify the request.
        Please tell us:
      </p>
      <ul>
        <li>Your registered mobile number</li>
        <li>Your name</li>
        <li>Whether you use ThanniCan as a vendor or a customer</li>
      </ul>
      <p>
        We verify ownership of the account before deleting it, and confirm once it&rsquo;s done —
        typically within 30 days of a verified request.
      </p>

      <h2>What gets deleted</h2>
      <p>
        Your profile and personal information — name, mobile number, addresses, saved preferences and
        push-notification token — are deleted, and your account is closed.
      </p>

      <h2>What we may retain</h2>
      <p>
        We may retain certain records for as long as required by law — for example, invoices and
        transaction records needed for accounting, tax or dispute-resolution purposes. Retained
        records are kept only for those purposes and for the period the law requires.
      </p>

      <h2>Before you delete</h2>
      <ul>
        <li>Settle any outstanding balances with your vendor or customers.</li>
        <li>Download any invoices or statements you want to keep.</li>
      </ul>

      <h2>Need help?</h2>
      <p>
        Contact <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> and we&rsquo;ll guide
        you through it.
      </p>
    </LegalLayout>
  );
}
