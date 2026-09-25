import type { Metadata } from "next";
import { Button } from "@/components/button";
import { site } from "@/site.config";

// Target of the vendor's share link / QR: {site.url}/join?code=XXXX. With the app installed,
// Android hands /join links straight to the app (verified App Link), so people land here when
// the app isn't installed yet, or when an in-app browser (e.g. WhatsApp's) opens the link.
export const metadata: Metadata = {
  title: "Join your vendor",
  description: `Connect with your water-can vendor on ${site.name}.`,
  // Links carry a vendor's code — keep them out of search results.
  robots: { index: false, follow: false },
};

const playUrl =
  site.playStoreUrl || `https://play.google.com/store/apps/details?id=${site.androidPackage}`;

/** Only show codes that look like shop codes; anything else is treated as a broken link. */
function cleanCode(raw: string | string[] | undefined): string | null {
  const value = (Array.isArray(raw) ? raw[0] : raw)?.trim();
  return value && /^[A-Za-z0-9-]{3,40}$/.test(value) ? value.toUpperCase() : null;
}

/** Opens the app when installed; otherwise Android falls back to the Play Store listing. */
function appIntentUrl(code: string): string {
  const fallback = encodeURIComponent(playUrl);
  return `intent://join?code=${encodeURIComponent(code)}#Intent;scheme=thannican;package=${site.androidPackage};S.browser_fallback_url=${fallback};end`;
}

export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const code = cleanCode((await searchParams).code);

  return (
    <div className="bg-water">
      <div className="mx-auto max-w-xl px-5 py-16">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Join your vendor on {site.name}
        </h1>

        {code ? (
          <>
            <p className="mt-4 text-lg text-ink-soft">
              Your water-can vendor invited you. Order, track deliveries and see your bills in the
              app.
            </p>

            <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-7 text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-ink-soft">
                Your vendor&rsquo;s shop code
              </p>
              <p className="mt-2 select-all font-mono text-3xl font-bold tracking-[0.2em] text-ink">
                {code}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={appIntentUrl(code)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-500/20 transition-colors hover:bg-brand-600"
                >
                  Open in the {site.name} app
                </a>
                <Button href={playUrl} variant="outline">
                  Get {site.name} on Google Play
                </Button>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-7">
              <h2 className="text-lg font-semibold text-ink">New to {site.name}?</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] text-ink-soft">
                <li>Install {site.name} from Google Play.</li>
                <li>Open it and sign in with your mobile number.</li>
                <li>
                  Tap <span className="font-medium text-ink">Enter vendor code</span> and type{" "}
                  <span className="font-mono font-semibold text-ink">{code}</span>.
                </li>
              </ol>
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-7">
            <p className="text-[15px] text-ink-soft">
              This link is missing your vendor&rsquo;s shop code. Ask your vendor to share it again,
              or get the app and enter the code they give you.
            </p>
            <div className="mt-6">
              <Button href={playUrl}>Get {site.name} on Google Play</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
