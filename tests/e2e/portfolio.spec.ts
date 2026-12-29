import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { createHash } from "node:crypto";
import { SLUGS, blockEmail, watchErrors } from "./helpers";

const SECTIONS = ["about", "education", "skills", "experience", "projects", "leadership", "research", "achievements", "contact"];
const RESUME_MD5 = "0cf89c8fb9fe7e10ad894bb8302c520a";

test.beforeEach(async ({ page }) => {
  await blockEmail(page);
});

test("home renders every section without console or network errors", async ({ page, baseURL }) => {
  const errors = watchErrors(page, baseURL!);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Madhulika");
  for (const id of SECTIONS) await expect(page.locator(`section#${id}`)).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);
  expect(errors).toEqual([]);
});

test("portrait is self-hosted, preloaded and loads at full resolution", async ({ page, request }) => {
  const remote: string[] = [];
  page.on("request", (r) => { if (/ibb\.co/.test(r.url())) remote.push(r.url()); });
  await page.goto("/");
  const img = page.locator('img[alt^="Portrait of"]');
  await expect(img).toHaveAttribute("src", "/portrait.webp");
  await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth), { timeout: 10_000 }).toBe(1254);
  expect(remote).toEqual([]);
  const res = await request.get("/portrait.webp");
  expect(res.headers()["content-type"]).toContain("image/webp");
  expect((await res.body()).length).toBeLessThan(200 * 1024);
});

test("there is exactly one h1 and one main landmark", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("main#main-content")).toHaveCount(1);
  await expect(page.locator("main footer")).toHaveCount(0);
});

test("desktop nav links scroll their section clear of the sticky header", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const label of ["Projects", "Research", "Contact"]) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    const id = label.toLowerCase();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect
      .poll(async () => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 5000 })
      .toBeGreaterThanOrEqual(70);
  }
});

test("skip link is the first focusable element and targets main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("keyboard focus is always visible and never lands on hidden content (Tab and Shift+Tab)", async ({ browser, baseURL }) => {
  test.setTimeout(120_000);
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 900 }, baseURL });
  const page = await ctx.newPage();
  await page.goto("/");
  const state = () => page.evaluate(() => {
    const e = document.activeElement;
    if (!e || e === document.body) return null;
    let op = 1; for (let n: Element | null = e; n; n = n.parentElement) op *= +getComputedStyle(n).opacity;
    const cs = getComputedStyle(e);
    const ring = (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 1) || /rgb/.test(cs.boxShadow);
    return { name: (e.textContent || e.getAttribute("aria-label") || e.tagName).replace(/\s+/g, " ").trim().slice(0, 30), op, ring };
  });
  const problems: string[] = [];
  let stops = 0;
  for (const key of [...Array(70).fill("Tab"), ...Array(20).fill("Shift+Tab")]) {
    await page.keyboard.press(key);
    const s = await state();
    if (!s) continue;
    stops++;
    if (s.op < 0.95) problems.push(`${key} "${s.name}" opacity ${s.op.toFixed(2)}`);
    if (!s.ring) problems.push(`${key} "${s.name}" has no focus indicator`);
  }
  expect(stops).toBeGreaterThan(60);
  expect(problems).toEqual([]);
  await ctx.close();
});

test("every link that opens a new tab says so to screen readers", async ({ page }) => {
  for (const path of ["/", "/resume/", "/blog/", ...SLUGS.map((s) => `/projects/${s}/`)]) {
    await page.goto(path);
    const silent = await page.locator('a[target="_blank"]').evaluateAll((links) =>
      links
        .map((a) => (a.getAttribute("aria-label") || a.textContent || "").replace(/\s+/g, " ").trim())
        .filter((name) => !/new tab/i.test(name)));
    expect(silent, path).toEqual([]);
  }
});

test("all content is visible without JavaScript", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 }, baseURL });
  const page = await ctx.newPage();
  for (const path of ["/", "/resume/", "/blog/", `/projects/${SLUGS[0]}/`]) {
    await page.goto(path);
    const hidden = await page.locator("main *").evaluateAll((els) =>
      els.filter((e) => getComputedStyle(e).opacity === "0" && (e.textContent || "").trim()).map((e) => (e.textContent || "").trim().slice(0, 40)));
    expect(hidden, path).toEqual([]);
  }
  await expect(page.locator("nav[aria-label='Main navigation']")).toBeVisible();
  await ctx.close();
});

test("content becomes visible even if the app's scripts fail to load", async ({ page }) => {
  await page.route(/\/_next\/static\/chunks\/.*\.js$/, (route) => route.abort());
  const loadedScripts: string[] = [];
  page.on("requestfinished", (r) => { if (/\.js(\?|$)/.test(r.url())) loadedScripts.push(r.url()); });
  await page.goto("/");
  await page.waitForTimeout(500);
  expect(loadedScripts, "no app script may load in this scenario").toEqual([]);
  expect(await page.evaluate(() => document.documentElement.dataset.hydrated ?? null), "app must not have hydrated").toBeNull();
  // The inline fallback removes the reveal gate (the "js" class) 4s after parsing when the app never hydrates.
  await expect(page.locator("html")).not.toHaveClass(/(^|\s)js(\s|$)/, { timeout: 10_000 });
  await page.waitForTimeout(700); // cards with `transition-all duration-500` fade in after the gate lifts
  // Check each element as a visitor would see it: scrolled into view. (Off-screen sections still use
  // content-visibility before hydration, and Chrome may report stale computed styles for content it is
  // not rendering, so off-screen readings are not meaningful.)
  const hidden: string[] = [];
  const reveals = page.locator("main [data-reveal]");
  for (let i = 0, n = await reveals.count(); i < n; i++) {
    const el = reveals.nth(i);
    await el.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
    if ((await el.evaluate((e) => getComputedStyle(e).opacity)) !== "1") hidden.push(await el.evaluate((e) => (e.textContent || "").trim().slice(0, 30)));
  }
  expect(hidden).toEqual([]);
});

test("theme toggle switches and persists across reloads", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const wasNight = ((await html.getAttribute("class")) || "").includes("theme-night");
  await page.getByRole("button", { name: wasNight ? "Day mode" : "Night mode" }).click();
  const expected = wasNight ? /theme-day/ : /theme-night/;
  await expect(html).toHaveClass(expected);
  await page.reload();
  await expect(html).toHaveClass(expected);
});

test("achievement counters end on their real values", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#achievements");
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  for (const [label, value] of [["Projects", String(SLUGS.length)], ["Research", "2"], ["Certifications", "7"], ["Leadership", "4"], ["Internships", "3"]]) {
    await expect(section.locator(`[data-counter="${value}"] > [aria-hidden="true"]`).first(), label).toHaveText(value);
    await expect(section.locator(`[data-counter="${value}"] > .sr-only`).first(), `${label} (screen reader)`).toHaveText(value);
  }
  await expect(section).toContainText("9.61");
});

test("counters are correct in server HTML (no JS / never scrolled)", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain(`data-counter="${SLUGS.length}"><span aria-hidden="true">${SLUGS.length}<`);
  expect(html).toContain('data-counter="7"><span aria-hidden="true">7<');
});

test("reduced motion: counters render final values immediately", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 }, baseURL });
  const page = await ctx.newPage();
  await page.goto("/#achievements");
  await expect(page.locator('#achievements [data-counter="3"] > [aria-hidden="true"]').first()).toHaveText("3");
  await ctx.close();
});

test("certifications are split into completed and in progress", async ({ page }) => {
  await page.goto("/#achievements");
  await expect(page.getByRole("heading", { name: /Completed \(7\)/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /In progress \(1\)/ })).toBeVisible();
  await expect(page.locator("#achievements")).toContainText("AI-901");
});

test("projects grid shows 7 cards and every filter yields results", async ({ page }) => {
  await page.goto("/#projects");
  const cards = page.locator("#projects article");
  await expect(cards).toHaveCount(SLUGS.length);
  const chips = page.locator("#projects button[aria-pressed]");
  const count = await chips.count();
  for (let i = 1; i < count; i++) {
    await chips.nth(i).click();
    await expect(chips.nth(i)).toHaveAttribute("aria-pressed", "true");
    expect(await cards.count()).toBeGreaterThan(0);
  }
  await chips.first().click();
  await expect(cards).toHaveCount(SLUGS.length);
});

// Netlify injects this comment into <head> when serving pages (inserted after <meta charSet> in production).
const NETLIFY_COMMENT = "\n<!-- This site is hosted on Netlify. Anyone can build and deploy a site\n     like this one for free: https://netlify.new/\n     Netlify hosting facts for this site: static/SSR served via Netlify Edge. -->";
const UNRELATED_COMMENT = "<!-- unrelated comment -->";
const injectIntoHead = (page: Page, comment: string) =>
  page.route((url) => url.pathname.endsWith("/"), async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace('<meta charSet="utf-8"/>', `<meta charSet="utf-8"/>${comment}`);
    await route.fulfill({ response, body });
  });

for (const path of ["/", ...SLUGS.map((s) => `/projects/${s}/`)]) {
  test(`hydrates without errors on ${path} when the Netlify comment is injected`, async ({ page, baseURL }) => {
    await blockEmail(page);
    await injectIntoHead(page, NETLIFY_COMMENT);
    const errors = watchErrors(page, baseURL!);
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });
}

test("the head script removes only the Netlify comment", async ({ page }) => {
  // App scripts are blocked so React never re-renders <head>: what remains is the inline script's work alone.
  await page.route(/\/_next\/static\/chunks\/.*\.js$/, (route) => route.abort());
  await injectIntoHead(page, `${NETLIFY_COMMENT}${UNRELATED_COMMENT}`);
  await page.goto("/");
  const comments = await page.evaluate(() =>
    [...document.head.childNodes].filter((n) => n.nodeType === Node.COMMENT_NODE).map((n) => (n as Comment).data.trim()));
  expect(comments).toEqual(["unrelated comment"]);
});

for (const slug of SLUGS) {
  test(`case study /projects/${slug}/ renders with all images loaded`, async ({ page, baseURL }) => {
    const errors = watchErrors(page, baseURL!);
    const res = await page.goto(`/projects/${slug}/`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Case Study \| D\.L\. Madhulika/);
    for (const h of ["Problem", "Architecture", "Outcome"]) {
      await expect(page.getByRole("heading", { name: new RegExp(h) }).first()).toBeVisible();
    }
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState("networkidle");
    const notLoaded = await page.locator("main img").evaluateAll((imgs) =>
      (imgs as HTMLImageElement[]).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
    expect(notLoaded).toEqual([]);
    const missingAlt = await page.locator("main img:not([alt])").count();
    expect(missingAlt).toBe(0);
    expect(errors).toEqual([]);
  });
}

test("accuracy guardrails hold on case studies", async ({ page }) => {
  await page.goto("/projects/nutrismart/");
  await expect(page.locator("main")).toContainText(/planned/i);
  await page.goto("/projects/agrifield/");
  expect((await page.locator("main").textContent()) || "").not.toMatch(/React|MongoDB/);
  await page.goto("/projects/dynamic-task-scheduler/");
  await expect(page.locator("main")).toContainText(/First Author/i);
  await expect(page.locator("main")).toContainText(/publication pending/i);
  await page.goto("/projects/yojantha/");
  await expect(page.locator("main")).toContainText(/team/i);
});

test("contact form: native validation blocks bad input and nothing is sent", async ({ page }) => {
  let sent = 0;
  await page.route(/emailjs\.com/, (route) => { sent++; return route.abort(); });
  await page.goto("/#contact");
  await page.locator("#contact button[type=submit]").click();
  expect(await page.locator("#contact-name").evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);
  await page.fill("#contact-email", "not-an-email");
  expect(await page.locator("#contact-email").evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);
  expect(sent).toBe(0);
});

test("contact form: inputs enforce length limits", async ({ page }) => {
  await page.goto("/#contact");
  for (const [id, max] of [["#contact-name", 100], ["#contact-email", 254], ["#contact-subject", 150], ["#contact-message", 5000]] as const) {
    await expect(page.locator(id)).toHaveAttribute("maxlength", String(max));
  }
  await page.fill("#contact-name", "x".repeat(150));
  await expect(page.locator("#contact-name")).toHaveValue("x".repeat(100));
});

// Playwright sets navigator.webdriver, which the form refuses (blockHeadless). Tests of the network path present
// themselves as a regular browser instead.
const asRegularBrowser = (page: Page) =>
  page.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }));

test("contact form: blocked request shows error, keeps text, offers fallback, ignores double submit", async ({ page }) => {
  await asRegularBrowser(page);
  let attempts = 0;
  // Every request to EmailJS is intercepted and aborted — nothing is delivered.
  await page.route(/emailjs\.com/, async (route) => {
    attempts++;
    await new Promise((r) => setTimeout(r, 800));
    return route.abort();
  });
  await page.goto("/#contact");
  await page.fill("#contact-name", "Playwright Test");
  await page.fill("#contact-email", "test@example.com");
  await page.fill("#contact-message", "Automated test; this request is blocked and never delivered.");
  const button = page.locator("#contact button[type=submit]");
  // Fire three submits in the same tick, before React can re-render the disabled button.
  await page.locator("#contact form").evaluate((form: HTMLFormElement) => {
    form.requestSubmit(); form.requestSubmit(); form.requestSubmit();
  });
  await expect(button).toBeDisabled();
  await expect(page.getByText(/couldn.t be sent/)).toBeVisible({ timeout: 20_000 });
  expect(attempts).toBe(1);
  await expect(page.locator("#contact-message")).toHaveValue(/Automated test/);
  await expect(page.getByRole("link", { name: "email me directly" })).toHaveAttribute("href", /^mailto:/);
  await expect(button).toBeEnabled();
  // A failed attempt must not start the rate limit: an immediate retry reaches the network again.
  await button.click();
  await expect.poll(() => attempts, { timeout: 20_000 }).toBe(2);
});

test("contact form: automated browsers are refused before any request is made", async ({ page }) => {
  let attempts = 0;
  await page.route(/emailjs\.com/, (route) => { attempts++; return route.abort(); });
  await page.goto("/#contact");
  await page.fill("#contact-name", "Playwright Test");
  await page.fill("#contact-email", "test@example.com");
  await page.fill("#contact-message", "Automated test; refused by blockHeadless.");
  await page.locator("#contact button[type=submit]").click();
  await expect(page.getByText(/couldn.t be sent/)).toBeVisible();
  expect(attempts).toBe(0);
});

test("contact form: rate limit allows one message per 10 seconds per browser", async ({ page }) => {
  await asRegularBrowser(page);
  let attempts = 0;
  // Intercepted with a fake success response: nothing is delivered.
  await page.route(/emailjs\.com/, (route) => { attempts++; return route.fulfill({ status: 200, body: "OK" }); });
  await page.goto("/#contact");
  const fill = async () => {
    await page.fill("#contact-name", "Playwright Test");
    await page.fill("#contact-email", "test@example.com");
    await page.fill("#contact-message", "Automated test; intercepted and never delivered.");
  };
  const button = page.locator("#contact button[type=submit]");
  await fill();
  await button.click();
  await expect(button).toHaveText(/Message Sent/);
  await fill();
  await button.click();
  await expect(page.getByText(/You sent a message moments ago/)).toBeVisible();
  await expect(page.getByRole("status")).toHaveText(/wait a few seconds/);
  await expect(page.getByRole("link", { name: "email me directly" })).toHaveAttribute("href", /^mailto:/);
  await expect(page.locator("#contact-message")).toHaveValue(/Automated test/);
  expect(attempts).toBe(1);
});

test("resume PDF is served byte-for-byte", async ({ request }) => {
  const res = await request.get("/resume.pdf");
  expect(res.status()).toBe(200);
  expect(createHash("md5").update(await res.body()).digest("hex")).toBe(RESUME_MD5);
});

test("resume page, blog, robots and sitemap respond", async ({ page, request }) => {
  for (const path of ["/resume/", "/blog/"]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  }
  await expect(page.getByText("No posts published yet")).toBeVisible();
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/User-Agent: \*/i);
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
});

test("unknown routes show the branded 404", async ({ page }) => {
  const res = await page.goto("/does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /doesn.t exist/ })).toBeVisible();
});

test("no phone number or IEEE WIE Vice Chair anywhere", async ({ page }) => {
  for (const path of ["/", "/resume/", "/blog/", ...SLUGS.map((s) => `/projects/${s}/`)]) {
    await page.goto(path);
    const text = (await page.locator("body").innerText()) + (await page.content());
    expect(text, path).not.toMatch(/Vice Chair/i);
    expect(text, path).not.toMatch(/\+91[\s-]?\d{5}[\s-]?\d{5}/);
  }
});

for (const theme of ["night", "day"] as const) {
  for (const path of ["/", "/projects/yojantha/", "/blog/", "/resume/"]) {
    test(`axe: no serious/critical WCAG A/AA violations on ${path} (${theme})`, async ({ page }) => {
      test.setTimeout(150_000); // axe on the full home page is slow
      await page.addInitScript((t) => window.localStorage.setItem("portfolio-theme", t), theme);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      // Trigger every whileInView animation so axe sees final, fully-opaque content.
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 600) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(1200);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const bad = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(bad.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 4).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    });
  }
}
