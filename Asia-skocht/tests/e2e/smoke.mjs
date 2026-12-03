/**
 * E2E smoke test against the static build.
 *   npm run build && npx serve@14 out -l 4173   (in another terminal)
 *   npm run test:e2e            (BASE=http://localhost:4173 by default)
 * Uses Playwright from the project or a global install.
 */
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

const require = createRequire(import.meta.url);
let pw;
try {
  pw = require("playwright");
} catch {
  pw = require(process.env.PLAYWRIGHT_PATH ?? "/opt/node-tools/node_modules/playwright");
}
const { chromium, devices } = pw;

const BASE = process.env.BASE ?? "http://localhost:4173";
const SHOTS = new URL("./screenshots/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? "✔" : "✘"} ${msg}`);
  if (!ok) failures++;
};

const IGNORED = [/THREE\.Clock/, /GPU stall/, /GL Driver Message/];
function watchConsole(page, bag) {
  page.on("console", (m) => {
    if (m.type() === "error" && !IGNORED.some((r) => r.test(m.text()))) bag.push(m.text());
  });
  page.on("pageerror", (e) => bag.push(e.message));
}

const gl = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"];
const browser = await chromium.launch({ args: gl });

// 1. Responsive: no horizontal overflow, no console errors, no hydration warnings.
for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920, 2560]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  watchConsole(page, errors);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  for (let y = 0; y < 20000; y += 800) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(40);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(overflow <= 0, `${width}px: no horizontal overflow (${overflow}px)`);
  check(errors.length === 0, `${width}px: no console errors ${errors.length ? JSON.stringify(errors.slice(0, 3)) : ""}`);
  await ctx.close();
}

// 2. Interactions on desktop.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  watchConsole(page, errors);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  check(new URL(page.url()).pathname === "/" && (await page.getAttribute("html", "lang")) === "uz", `Uzbek site served at the root (${page.url()})`);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  check((await page.locator("html").getAttribute("lang")) === "uz", "html lang=uz");
  check((await page.locator("h1").count()) === 1, "exactly one h1");
  check((await page.locator("#home img").count()) >= 2, "hero banner photos rendered");

  const before = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: /mavzuga o‘tish/ }).first().click();
  const after = await page.locator("html").getAttribute("data-theme");
  check(before !== after, `theme toggles (${before} → ${after})`);
  await page.reload({ waitUntil: "networkidle" });
  check((await page.locator("html").getAttribute("data-theme")) === after, "theme persists after reload");

  await page.getByRole("button", { name: "Keyingi slayd" }).click();
  await page.waitForTimeout(800);
  check((await page.getByText("02 / 05").count()) === 1, "carousel next works");

  await page.locator("#products").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Ofis", exact: true, pressed: false }).first().click();
  check((await page.locator("#products article").count()) >= 1, "category filter shows results");
  await page.fill("#product-search", "zzzz");
  await page.waitForTimeout(500);
  check((await page.getByText("Bunday mahsulot topilmadi").count()) === 1, "search empty state");
  await page.getByRole("button", { name: "Filtrni tozalash" }).last().click();
  await page.waitForTimeout(500);
  check((await page.locator("#products article").count()) === 10, "filter reset shows all 10");

  await page.locator("#products article").first().getByRole("button", { name: "Batafsil", exact: true }).click();
  await page.waitForSelector("dialog[open]");
  check(true, "product modal opens");
  await page.getByRole("button", { name: "3D", exact: true }).click();
  await page.waitForSelector("dialog[open] canvas", { timeout: 15000 }).then(
    () => check(true, "modal 3D viewer renders"),
    () => check(false, "modal 3D viewer renders"),
  );
  await page.screenshot({ path: `${SHOTS}modal.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  check((await page.locator("dialog[open]").count()) === 0, "modal closes on Escape");

  await page.locator("#faq").scrollIntoViewIfNeeded();
  const q = page.getByRole("button", { name: "Ulgurji hajmda buyurtma berish mumkinmi?" });
  await q.click();
  check((await q.getAttribute("aria-expanded")) === "true", "FAQ opens");

  await page.locator("#inquiry").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "So‘rov yuborish" }).click();
  check((await page.locator("#inq-name[aria-invalid=true]").count()) === 1, "form validation errors shown");
  await page.fill("#inq-name", "Test");
  await page.fill("#inq-phone", "+998 90 123 45 67");
  await page.selectOption("#inq-product", "clear-packing");
  await page.fill("#inq-quantity", "50");
  await page.check("#inq-consent");
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: "So‘rov yuborish" }).click();
  await page.waitForTimeout(500);
  check((await page.getByText("Onlayn yuborish hali ulanmagan").count()) === 1, "honest not-configured message (no fake success)");
  await page.screenshot({ path: `${SHOTS}form.png` });

  await page.locator('a[hreflang="ru"]').first().click();
  await page.waitForURL(/\/ru\//);
  check((await page.locator("html").getAttribute("lang")) === "ru", "language switch to ru");
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  check(page.url().includes("/ru/"), "language preference remembered at /");
  check(errors.length === 0, `desktop flow: no console errors ${JSON.stringify(errors.slice(0, 3))}`);
  await ctx.close();
}

// 3. Mobile menu.
{
  const ctx = await browser.newContext({ ...devices["iPhone 13"] });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/en/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForSelector("#mobile-drawer");
  check(true, "mobile drawer opens");
  await page.screenshot({ path: `${SHOTS}mobile-menu.png` });
  await page.keyboard.press("Escape");
  // Wait for the exit animation to finish rather than a fixed delay.
  const closed = await page
    .waitForSelector("#mobile-drawer", { state: "detached", timeout: 4000 })
    .then(() => true, () => false);
  check(closed, "drawer closes on Escape");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#mobile-drawer").getByRole("link", { name: /FAQ/ }).click();
  await page.waitForTimeout(1200);
  check(page.url().endsWith("#faq"), "drawer link navigates");
  await ctx.close();
}

// 4. Reduced motion: no autoplay progress, page still complete.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(7500);
  check((await page.getByText("01 / 05").count()) === 1, "reduced motion: carousel does not autoplay");
  await ctx.close();
}

await browser.close();

// 5. No WebGL → static fallback, no errors.
{
  const b = await chromium.launch({ args: ["--disable-webgl", "--disable-webgl2", "--disable-3d-apis"] });
  const page = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  watchConsole(page, errors);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  check((await page.locator("canvas").count()) === 0, "no-WebGL: no canvas");
  await page.locator("#viewer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  check((await page.locator('#viewer svg[role="img"]').count()) >= 1, "no-WebGL: 3D viewer shows static illustration");
  check(errors.length === 0, `no-WebGL: no console errors ${JSON.stringify(errors.slice(0, 3))}`);
  await page.screenshot({ path: `${SHOTS}no-webgl.png` });
  await b.close();
}

console.log(failures ? `\n${failures} check(s) failed` : "\nAll smoke checks passed");
process.exit(failures ? 1 : 0);
