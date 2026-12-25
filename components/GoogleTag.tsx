import Script from 'next/script';

const GOOGLE_TAG_ID = 'GTM-MKK4GMMV';

/**
 * Google tag container, which sends visits to Google Analytics. Production only,
 * so local development never counts as traffic. The Google domains it needs are
 * allowed in the Content-Security-Policy in next.config.ts.
 */
export function GoogleTag() {
  if (process.env.NODE_ENV !== 'production') return null;
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      <Script
        id="google-tag"
        src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
