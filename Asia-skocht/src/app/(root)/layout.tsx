import type { Metadata } from "next";
import { LOCALE_STORAGE_KEY, localePath, locales } from "@/lib/i18n";
import { LocaleHtml, buildMetadata } from "../_shell/shell";

export { viewport } from "../_shell/shell";

export const metadata: Metadata = buildMetadata("uz");

/**
 * Visitors who explicitly picked Russian or English in the switcher go back to
 * their language; everyone else gets the Uzbek site right here at “/”.
 * The browser language is ignored on purpose (primary audience reads Uzbek).
 */
const paths = Object.fromEntries(locales.map((l) => [l, localePath(l)]));
const remember = `(function(){try{var p=${JSON.stringify(paths)},s=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(s&&s!=='uz'&&p[s])location.replace(p[s]+location.search+location.hash)}catch(e){}})();`;

export default function UzbekRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleHtml locale="uz" head={<script dangerouslySetInnerHTML={{ __html: remember }} />}>
      {children}
    </LocaleHtml>
  );
}
