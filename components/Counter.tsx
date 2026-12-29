"use client";
import { useEffect, useRef, useState } from "react";

// Renders the real value by default (server HTML, no-JS, reduced motion, or if the animation never starts),
// and only counts up from 0 once the number is actually scrolled into view.
export default function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1200);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);
  // Screen readers get the final value once; the animating digits are hidden from them.
  return (
    <span ref={ref} data-counter={`${target}${suffix}`}>
      <span aria-hidden="true">{n}{suffix}</span>
      <span className="sr-only">{target}{suffix}</span>
    </span>
  );
}
