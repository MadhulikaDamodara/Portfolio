"use client";
import { useEffect } from "react";

// Scroll reveal for elements marked with data-reveal (styles in app/globals.css).
// Content is visible by default: elements are only hidden while <html> has the "js" class, which the inline
// head script in app/layout.tsx adds. That script removes the class again if this component has not mounted
// within a few seconds (for example if a script failed to load), so content is never left invisible.
export default function RevealObserver() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    const reveal = (el: Element) => el.setAttribute("data-revealed", "");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(reveal);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const observeWithin = (scope: ParentNode) =>
      scope.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));
    observeWithin(document);
    // Content added later (client-side navigation, filtered project cards) is observed as it appears.
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]:not([data-revealed])")) io.observe(node);
          observeWithin(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
