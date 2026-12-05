"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades `.rv` blocks in as they enter the viewport. Content stays visible
 * without JS (the hiding rule only applies under `.js-reveal`).
 *
 * Elements already on screen are revealed immediately, and the page is
 * rescanned shortly after load so nodes that React re-renders after the first
 * pass are still picked up instead of staying hidden.
 */
export default function RevealInit() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLElement>(".rv").forEach((el) => el.classList.add("in"));
      return;
    }
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    const scan = () =>
      document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add("in");
        else io.observe(el);
      });
    scan();
    const timers = [setTimeout(scan, 400), setTimeout(scan, 1500)];
    return () => {
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, [pathname]);
  return null;
}
