import type { Page, ConsoleMessage } from "@playwright/test";

export const SLUGS = [
  "yojantha",
  "smartretailmanager",
  "nutrismart",
  "dynamic-task-scheduler",
  "agrifield",
  "smart-plant-monitoring",
  "visual-learning-platform",
];

// Never let a test reach EmailJS; the contact form must not actually send anything.
export async function blockEmail(page: Page) {
  await page.route(/emailjs\.com/, (route) => route.abort());
}

// Collects console errors and failed same-origin requests for the lifetime of the page.
export function watchErrors(page: Page, baseURL: string) {
  const errors: string[] = [];
  const origin = new URL(baseURL).origin;
  const ignore = [/Download the React DevTools/, /\[HMR\]/, /\[Fast Refresh\]/];
  page.on("console", (m: ConsoleMessage) => {
    if (m.type() === "error" && !ignore.some((r) => r.test(m.text()))) errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("response", (r) => {
    const url = new URL(r.url());
    if (url.origin === origin && r.status() >= 400) errors.push(`http ${r.status()}: ${url.pathname}`);
  });
  return errors;
}
