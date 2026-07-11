import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated={site.lastUpdated}
      intro={`This policy explains what information ${site.name} collects, how we use it, and the choices you have. ${site.name} is operated by ${site.company}.`}
    >
      <h2>Information we collect</h2>
      <p>We collect only what we need to run water-can ordering, delivery and billing:</p>
      <ul>
        <li>
          <strong>Account details</strong> — your mobile number (used to sign in with a one-time
          password sent by SMS or WhatsApp), your name, and — for vendors — your business name and
          profile.
        </li>
        <li>
          <strong>Addresses &amp; location</strong> — delivery addresses you add, and, with your
          permission, your device location to find nearby vendors and support deliveries. You can
          deny or revoke location access in your device settings.
        </li>
        <li>
          <strong>Orders &amp; account activity</strong> — orders, deliveries, quantities, prices,
          running balances (khata), invoices and statements.
        </li>
        <li>
          <strong>Payments</strong> — payment amounts, methods and references, and any payment-proof
          screenshots you choose to upload. We do not store full card details; online payments are
          handled by our payment processor.
        </li>
        <li>
          <strong>Device &amp; technical data</strong> — a push-notification token, app version, and
          basic diagnostic logs needed to keep the app working.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>Provide and operate the app — orders, deliveries, billing and khata.</li>
        <li>Send transactional notifications (order updates, payment reminders) and OTPs.</li>
        <li>Connect vendors and customers so an order can be fulfilled.</li>
        <li>Provide customer support and respond to your requests.</li>
        <li>Protect against fraud, abuse and security incidents.</li>
        <li>Improve the app and comply with legal and tax obligations.</li>
      </ul>

      <h2>How information is shared</h2>
      <p>
        We do <strong>not</strong> sell your personal information. We share it only in these cases:
      </p>
      <ul>
        <li>
          <strong>Between vendors and customers</strong> — to fulfil an order, a vendor and customer
          can see the details necessary for it (such as name, delivery address, phone number and
          order/payment information).
        </li>
        <li>
          <strong>Service providers</strong> that process data on our behalf, including SMS/OTP
          delivery, payment processing, maps and geocoding, cloud file storage, and push
          notifications. They may only use the data to provide their service to us.
        </li>
        <li>
          <strong>Legal reasons</strong> — where required by law, regulation or valid legal process,
          or to protect the rights and safety of users.
        </li>
      </ul>

      <h2>Data retention</h2>
      <p>
        We keep your information while your account is active and for as long as needed to provide
        the service. Transaction and billing records may be retained longer where required for
        accounting, tax or legal purposes. See <a href="/delete-account">Delete account</a> to
        request deletion.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable technical and organisational measures — including encrypted connections
        (HTTPS) and access controls — to protect your information. No method of transmission or
        storage is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>View and update your profile and addresses in the app.</li>
        <li>Control location and notification permissions in your device settings.</li>
        <li>
          Request deletion of your account and data — see <a href="/delete-account">Delete account</a>.
        </li>
      </ul>

      <h2>Children</h2>
      <p>
        {site.name} is intended for business use by adults (18+) and is not directed to children.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be reflected by the
        &ldquo;Last updated&rdquo; date above.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about privacy? Email us at{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. {site.company},{" "}
        {site.locationLegal}.
      </p>
    </LegalLayout>
  );
}
