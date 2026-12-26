"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const MEASUREMENT_ID = "G-BZC9DKKQ45";
const STORAGE_KEY = "pmbility.analytics-consent.v1";
type Consent = "granted" | "denied";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-BZC9DKKQ45"?: boolean;
};

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const english = pathname?.startsWith("/en");
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [loadTag, setLoadTag] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* Ask each visit if storage is unavailable. */ }
    if (saved === "granted" || saved === "denied") setConsent(saved);
    else setOpen(true);
    setReady(true);
  }, []);

  useEffect(() => {
    if (consent !== "granted" || !["pmbility.com", "www.pmbility.com"].includes(location.hostname)) return;
    const analytics = window as AnalyticsWindow;
    analytics["ga-disable-G-BZC9DKKQ45"] = false;
    analytics.dataLayer = analytics.dataLayer || [];
    analytics.gtag = analytics.gtag || function () {
      analytics.dataLayer!.push(arguments);
    };
    analytics.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    analytics.gtag("js", new Date());
    analytics.gtag("config", MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    // GA4 enhanced measurement tracks subsequent browser-history navigation.
    setLoadTag(true);
  }, [consent]);

  function choose(value: Consent) {
    if (value === "denied") {
      const analytics = window as AnalyticsWindow;
      analytics["ga-disable-G-BZC9DKKQ45"] = true;
      analytics.gtag?.("consent", "update", { analytics_storage: "denied" });
      // Remove only this property's first-party cookies, including domain cookies.
      for (const name of ["_ga", "_ga_BZC9DKKQ45"]) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        const parts = location.hostname.split(".");
        for (let i = 0; i < parts.length - 1; i++) {
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${parts.slice(i).join(".")}`;
        }
      }
    }
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* Choice still applies to this page. */ }
    setConsent(value);
    setOpen(false);
    // Clear the already-loaded tag and its listeners when withdrawing consent.
    if (value === "denied" && loadTag) location.reload();
  }

  if (!ready) return null;
  return (
    <>
      {loadTag && <Script id="pmbility-ga4" src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`} strategy="afterInteractive" />}
      {open ? (
        <section role="region" aria-label={english ? "Analytics privacy settings" : "Ustawienia prywatności analityki"} className="analytics-consent">
          <strong>{english ? "Optional analytics" : "Opcjonalna analityka"}</strong>
          <p>{english
            ? "With your permission, Google Analytics uses cookies and sends information about visits and interactions to Google to help improve this website. Analytics stays off until you accept. You can withdraw consent using Analytics settings."
            : "Za Twoją zgodą Google Analytics używa plików cookie i przesyła Google informacje o odwiedzinach i interakcjach, aby pomóc ulepszać tę stronę. Analityka pozostaje wyłączona do czasu akceptacji. Zgodę możesz wycofać przez Ustawienia analityki."}</p>
          <p><a href={english ? "/en/prywatnosc/" : "/pl/prywatnosc/"}>{english ? "Privacy information" : "Informacja o prywatności"}</a></p>
          <p><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">{english ? "How Google uses data" : "Jak Google wykorzystuje dane"}</a></p>
          <div className="analytics-consent-actions">
            <button type="button" onClick={() => choose("denied")}>{english ? "Reject analytics" : "Odrzuć analitykę"}</button>
            <button type="button" onClick={() => choose("granted")}>{english ? "Accept analytics" : "Akceptuję analitykę"}</button>
          </div>
        </section>
      ) : <button type="button" className="analytics-settings" onClick={() => setOpen(true)}>{english ? "Analytics settings" : "Ustawienia analityki"}</button>}
    </>
  );
}
