"use client";

import { useEffect } from "react";

export default function ParallaxMotion() {
  useEffect(() => {
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scopes = Array.from(document.querySelectorAll<HTMLElement>(
      ".hero, .subhero, .shop-hero, .story, .movement, .journey, .parallax-break, .featured-story, .story-grid, .shop-banner"
    ));

    const clearDepth = () => {
      scopes.forEach((scope) => {
        scope.style.removeProperty("--parallax-bg-y");
        scope.style.removeProperty("--parallax-mid-y");
        scope.style.removeProperty("--parallax-fg-y");
      });
    };

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (reducedMotion.matches) {
          clearDepth();
          return;
        }

        const viewportHeight = window.innerHeight;
        const motionScale = window.innerWidth <= 900 ? 0.42 : 1;
        const maxShift = window.innerWidth <= 900 ? 36 : 90;

        scopes.forEach((scope) => {
          const bounds = scope.getBoundingClientRect();
          if (bounds.bottom < -viewportHeight || bounds.top > viewportHeight * 2) return;

          const sectionCenter = bounds.top + bounds.height / 2;
          const rawShift = (viewportHeight / 2 - sectionCenter) * 0.11 * motionScale;
          const backgroundShift = Math.max(-maxShift, Math.min(maxShift, rawShift));

          scope.style.setProperty("--parallax-bg-y", `${backgroundShift.toFixed(2)}px`);
          scope.style.setProperty("--parallax-mid-y", `${(backgroundShift * 0.5).toFixed(2)}px`);
          scope.style.setProperty("--parallax-fg-y", `${(backgroundShift * -0.24).toFixed(2)}px`);
        });
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", update);
      clearDepth();
    };
  }, []);
  return null;
}
