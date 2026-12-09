"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import {
  analyticsAllowed,
  CONSENT_OPEN_EVENT,
  getAnalyticsConsent,
  GOOGLE_ANALYTICS_ID,
  saveAnalyticsConsent,
  subscribeToAnalyticsConsent,
  type AnalyticsConsent,
} from "@/lib/analytics-consent";

const serverConsent = () => null;

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}

export function AnalyticsConsentControls() {
  const pathname = usePathname();
  if (pathname === "/invoices") return null;
  return <SiteAnalyticsConsentControls />;
}

function SiteAnalyticsConsentControls() {
  const consent = useSyncExternalStore(subscribeToAnalyticsConsent, getAnalyticsConsent, serverConsent);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, openSettings);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openSettings);
  }, []);

  function choose(choice: Exclude<AnalyticsConsent, null>) {
    const wasAccepted = consent === "accepted";
    const reloadSafe = saveAnalyticsConsent(choice);
    setSettingsOpen(false);
    if (choice === "rejected" && wasAccepted) {
      // Unmounting does not remove listeners already installed by providers.
      if (reloadSafe) {
        window.location.reload();
      } else {
        const url = new URL(window.location.href);
        url.searchParams.set("analytics", "off");
        window.location.replace(url);
      }
    }
  }

  return (
    <>
      {consent === "accepted" && (
        <>
          <Analytics beforeSend={(event) => analyticsAllowed() ? event : null} />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window['ga-disable-${GOOGLE_ANALYTICS_ID}'] = false;
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'granted', ad_storage: 'denied',
                ad_user_data: 'denied', ad_personalization: 'denied'
              });
              gtag('js', new Date());
              gtag('config', '${GOOGLE_ANALYTICS_ID}', {
                allow_google_signals: false, allow_ad_personalization_signals: false
              });
            `}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`} strategy="lazyOnload" />
          <Script src="https://analytics.ahrefs.com/analytics.js" data-key="zCLC+rjJQ9XshNm2L5qAkQ" strategy="lazyOnload" />
        </>
      )}
      {(consent === null || settingsOpen) && (
        <section
          aria-label="Cookie settings"
          className="fixed inset-x-3 bottom-[max(4.75rem,env(safe-area-inset-bottom))] mx-auto max-w-5xl rounded-xl border border-white/20 bg-[#101713]/95 px-4 py-3 text-sm text-white shadow-2xl backdrop-blur-md md:inset-x-6 md:bottom-[max(1rem,env(safe-area-inset-bottom))]"
          style={{ zIndex: 100 }}
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
            <p className="leading-snug text-white/85">
              <strong className="font-semibold text-white">Analytics choice:</strong>{" "}
              Google Analytics, Ahrefs and Vercel Analytics stay off unless you allow them. Change anytime in Cookie settings.{" "}
              <Link className="underline underline-offset-4 hover:text-cyan-300" href="/privacy">Privacy policy</Link>
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button type="button" onClick={() => choose("rejected")} className="min-h-[40px] rounded-lg border border-white/35 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/10">Reject</button>
              <button type="button" onClick={() => choose("accepted")} className="min-h-[40px] rounded-lg border border-cyan-300/60 bg-cyan-300/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-cyan-300/25">Allow analytics</button>
              {consent !== null && <button type="button" onClick={() => setSettingsOpen(false)} className="min-h-[40px] px-2 py-1.5 text-xs underline underline-offset-4">Close</button>}
            </div>
          </div>
          <noscript>JavaScript is disabled, so optional analytics are off.</noscript>
        </section>
      )}
    </>
  );
}
