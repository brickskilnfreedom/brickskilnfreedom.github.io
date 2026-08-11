"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelectors = [
  ".editorial-media",
  ".program-grid",
  ".feature-grid > *",
  ".faith-grid > *",
  ".pathway-line",
  ".impact-grid",
  ".story-empty",
  ".social-feed-frame",
  ".donation-cta-inner",
  ".quote-band blockquote",
].join(",");

export function MotionEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateHeader = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        header?.classList.toggle("is-scrolled", window.scrollY > 18);
        frame = 0;
      });
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      return () => {
        window.removeEventListener("scroll", updateHeader);
        if (frame) window.cancelAnimationFrame(frame);
      };
    }

    document.documentElement.classList.add("motion-ready");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
      window.removeEventListener("scroll", updateHeader);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
