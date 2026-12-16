// Screenshots, horizontal overflow, console errors and axe checks against a running dev server.
// Usage: node scripts/check-pages.mjs <output-dir> [path ...]
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const [out, ...paths] = process.argv.slice(2);
const base = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome" });

for (const path of paths.length ? paths : ["/"]) {
  for (const width of [360, 390, 768, 1024, 1440]) {
    for (const mode of ["light", "dark"]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.addInitScript((value) => localStorage.setItem("theme-mode", value), mode);
      const page = await context.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));

      await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 120000 });
      await page.waitForTimeout(3500);
      // Scroll through once so reveal animations and lazy images run
      for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 500) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(120);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(1500);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const name = `${path.replace(/\W+/g, "") || "home"}-${width}-${mode}`;
      await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });

      let axe = "";
      if (width === 360 || width === 1440) {
        const { violations } = await new AxeBuilder({ page }).analyze();
        axe = violations
          .filter((v) => ["serious", "critical"].includes(v.impact))
          .map((v) => `\n    ${v.id} x${v.nodes.length}: ${v.nodes.slice(0, 4).map((n) => n.any[0]?.data?.contrastRatio ? `${n.any[0].data.contrastRatio} ${n.any[0].data.fgColor}/${n.any[0].data.bgColor} ${n.html.slice(0, 70)}` : n.html.slice(0, 120)).join(" | ").slice(0, 700)}`)
          .join("");
      }
      console.log(`${name}: overflow=${overflow} errors=${errors.length}${[...new Set(errors)].slice(0, 4).map((e) => "\n    ! " + e).join("")}${axe}`);
      await context.close();
    }
  }
}

await browser.close();
