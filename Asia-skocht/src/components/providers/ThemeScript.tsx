/**
 * Inline, render-blocking script that applies the saved/system theme before the
 * first paint — prevents the light/dark flash. Kept tiny on purpose.
 */
export const THEME_STORAGE_KEY = "asia-skoch-theme";

const code = `(function(){try{var k='${THEME_STORAGE_KEY}';var t=localStorage.getItem(k);if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
