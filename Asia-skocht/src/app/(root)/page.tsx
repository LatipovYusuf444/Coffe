import { LOCALE_STORAGE_KEY, defaultLocale, locales } from "@/lib/i18n";

/**
 * “/” → saved language (localStorage) → browser language → Uzbek (default).
 * Works on any static host; <noscript> and the visible link cover no-JS users.
 */
const script = `(function(){var l=${JSON.stringify(locales)},d=${JSON.stringify(defaultLocale)},s;try{s=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)})}catch(e){}if(l.indexOf(s)<0){var n=(navigator.language||'').slice(0,2).toLowerCase();s=l.indexOf(n)>=0?n:d}location.replace('/'+s+'/'+location.hash)})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <p style={{ padding: 24 }}>
        <a href={`/${defaultLocale}/`} style={{ color: "#c9a76b" }}>
          ASIA SKOCH
        </a>
      </p>
    </>
  );
}
