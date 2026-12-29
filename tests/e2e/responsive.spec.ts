import { test, expect } from "@playwright/test";
import { blockEmail } from "./helpers";

const PAGES = ["/", "/projects/yojantha/", "/projects/dynamic-task-scheduler/", "/resume/", "/blog/", "/does-not-exist/"];

test.beforeEach(async ({ page }) => {
  await blockEmail(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
});

for (const path of PAGES) {
  test(`no horizontal overflow on ${path}`, async ({ page }, info) => {
    test.setTimeout(150_000); // full-page screenshots of the long home page are slow
    await page.goto(path);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    const overflow = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const offenders = [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > vw + 1 && !el.closest("[aria-hidden=true], .pointer-events-none");
        })
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
      return { scroll: document.documentElement.scrollWidth - vw, offenders };
    });
    expect(overflow.scroll, overflow.offenders.join("\n")).toBeLessThanOrEqual(0);
    if (path === "/" || path === "/projects/yojantha/") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `test-results/shots/${info.project.name}${path.replace(/\//g, "_")}.png`, fullPage: true, timeout: 90_000 });
    }
  });
}

test("hero metric labels fit inside their cards", async ({ page }) => {
  await page.goto("/");
  const overflowing = await page.locator("#home dl dt").evaluateAll((els) =>
    els.filter((dt) => dt.scrollWidth - dt.clientWidth > 1).map((dt) => dt.textContent));
  expect(overflowing).toEqual([]);
});

test("mobile menu opens, closes with Escape, and links navigate", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 1280, "desktop navigation is shown at xl widths");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.locator("#mobile-navigation");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await menu.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(menu).toBeHidden({ timeout: 10_000 });
});

for (const path of PAGES) {
  test(`interactive targets on ${path} are at least 24x24px`, async ({ page }) => {
    await page.goto(path);
    // WCAG 2.5.8 exempts links inside running text, so inline links with surrounding text are skipped.
    const small = await page.locator("a[href], button, input, textarea, select").evaluateAll((els) =>
      els
        .filter((e) => {
          const r = e.getBoundingClientRect();
          if (!r.width || !r.height || e.classList.contains("skip-link")) return false;
          const inline = e.tagName === "A" && getComputedStyle(e).display === "inline" && /\S/.test((e.parentElement?.textContent || "").replace(e.textContent || "", ""));
          return !inline && (r.width < 24 || r.height < 24);
        })
        .map((e) => `${(e.textContent || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 30)} (${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)})`));
    expect(small).toEqual([]);
  });
}

test("hero links and buttons meet the 24px target size", async ({ page }) => {
  await page.goto("/");
  const small = await page.locator("#home a, #home button").evaluateAll((els) =>
    els
      .map((e) => ({ t: (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30), r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && (r.height < 24 || r.width < 24))
      .map(({ t }) => t));
  expect(small).toEqual([]);
});
