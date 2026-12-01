/**
 * Inline, render-blocking script that applies the saved/system theme before the
 * first paint — prevents the light/dark flash. Kept tiny on purpose.
 */
import { ANNOUNCE_STORAGE_KEY, announcement } from "@/data/announcements";

export const THEME_STORAGE_KEY = "asia-skoch-theme";

// Hides the announcement bar before paint for visitors who closed this one.
const announceCode = `(function(){var h=document.documentElement;try{if(!${JSON.stringify(announcement.enabled)}||localStorage.getItem(${JSON.stringify(ANNOUNCE_STORAGE_KEY)})===${JSON.stringify(announcement.id)})h.dataset.announce='off'}catch(e){}})();`;

const code = `(function(){try{var k='${THEME_STORAGE_KEY}';var t=localStorage.getItem(k);if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code + announceCode }} />;
}
