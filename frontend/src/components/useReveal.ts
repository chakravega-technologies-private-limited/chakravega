"use client";

import { useEffect, useRef } from "react";

/**
 * Reveals `.reveal` descendants of the returned ref once the element scrolls
 * into view, staggering them in DOM order. Elements stay visible afterwards,
 * and everything is shown immediately when IntersectionObserver is missing
 * (or when the visitor prefers reduced motion, handled in globals.css).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  step = 90,
  threshold = 0.12
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const items = Array.from(node.querySelectorAll<HTMLElement>(".reveal"));
    if (items.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          items.forEach((el, index) => {
            if (el.classList.contains("visible")) return;
            window.setTimeout(() => el.classList.add("visible"), index * step);
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [step, threshold]);

  return ref;
}
