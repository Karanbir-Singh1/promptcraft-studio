import Script from "next/script";
import { siteConfig } from "@/config/site";
import { getPublishedTools } from "@/data/tools";
import type { ToolSearchItem } from "@/components/search/CommandSearch";

export function getSerializedSearchTools(): ToolSearchItem[] {
  return getPublishedTools().map((t) => ({
    id: t.id,
    name: t.name,
    shortName: t.shortName,
    tagline: t.tagline,
    canonicalUrl: t.canonicalUrl,
    category: t.category,
    locale: t.locale,
    primaryKeyword: t.primaryKeyword,
  }));
}

export function ShellAnalyticsAndAdScripts() {
  const gaId = siteConfig.analytics.gaMeasurementId;
  const adsActive =
    siteConfig.ads.enabled && Boolean(siteConfig.ads.publisherId);
  const cmpUrl = siteConfig.ads.cmpScriptUrl;

  return (
    <>
      {/* Google Consent Mode v2 default-denied baseline before optional GA4/AdSense */}
      {(gaId || adsActive) && (
        <Script id="consent-mode-defaults" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'wait_for_update': 500
            });
          `}
        </Script>
      )}

      {cmpUrl && (
        <Script src={cmpUrl} strategy="afterInteractive" />
      )}

      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {adsActive && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.ads.publisherId}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
