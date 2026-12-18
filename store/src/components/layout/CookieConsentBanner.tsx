"use client";

import { useState, useSyncExternalStore } from "react";
import Script from "next/script";
import {
  CLARITY_PROJECT_ID,
  COOKIE_CONSENT_KEY,
  GA_TRACKING_ID,
  isProductionAnalyticsHost,
} from "@/lib/analytics";

type Consent = "accepted" | "rejected";

function subscribeToStorage(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getStoredConsent(): Consent | null {
  try {
    const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    return stored === "accepted" || stored === "rejected" ? stored : null;
  } catch {
    return null;
  }
}

function getServerConsent(): Consent | null {
  return null;
}

export function CookieConsentBanner() {
  const storedConsent = useSyncExternalStore(
    subscribeToStorage,
    getStoredConsent,
    getServerConsent,
  );
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [override, setOverride] = useState<Consent | null>(null);
  const consent = override ?? storedConsent;

  const choose = (value: Consent) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } catch {
      // Storage unavailable: still dismiss the banner for this visit.
    }
    setOverride(value);
  };

  const shouldLoadAnalytics =
    hydrated && consent === "accepted" && isProductionAnalyticsHost();

  return (
    <>
      {shouldLoadAnalytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', '${GA_TRACKING_ID}');
            `}
          </Script>
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
            `}
          </Script>
        </>
      )}

      {hydrated && consent === null && (
        <div
          role="region"
          aria-label="Consentimento de cookies"
          className="fixed inset-x-0 bottom-0 z-[100] px-4 pb-4 sm:px-6 sm:pb-6"
        >
          <div className="mx-auto flex max-w-[1400px] flex-col gap-4 border border-brand-midnight/10 bg-brand-white px-6 py-5 shadow-2xl sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[10px] font-bold tracking-[0.3em] text-brand-midnight uppercase">
                A sua privacidade
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-midnight/60">
                Usamos cookies do Google Analytics e do Microsoft Clarity para
                perceber como utiliza a nossa loja e onde podemos melhorar. Só
                os carregamos se aceitar.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => choose("rejected")}
                className="border border-brand-midnight/20 px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] text-brand-midnight uppercase transition-colors hover:border-brand-midnight hover:text-brand-gold"
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="bg-brand-midnight px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] text-brand-white uppercase transition-colors hover:bg-brand-gold"
              >
                Aceitar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
