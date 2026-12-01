import { LOCALE_STORAGE_KEY, defaultLocale, locales } from "@/lib/i18n";

/**
 * “/” → the language the visitor explicitly picked in the switcher, otherwise
 * Uzbek. The browser language is deliberately ignored: the site’s primary
 * audience reads Uzbek even when their browser is set to Russian or English.
 */
const script = `(function(){var l=${JSON.stringify(locales)},s;try{s=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)})}catch(e){}if(l.indexOf(s)<0)s=${JSON.stringify(defaultLocale)};location.replace('/'+s+'/'+location.hash)})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <p style={{ padding: 24 }}>
        <a href={`/${defaultLocale}/`} style={{ color: "#c9a76b" }}>
          ASIA SCOTCH
        </a>
      </p>
    </>
  );
}
