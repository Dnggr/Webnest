"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const scrubbed = CSS.supports("animation-timeline: view()");
    const targets = document.querySelectorAll(
      scrubbed ? ".wipe" : ".reveal, .wipe",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          if (target.classList.contains("reveal")) {
            target.style.animationDelay = `${order * 90}ms`;
            order += 1;
          }
          target.classList.replace("armed", "seen");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const target of targets) {
      target.classList.add("armed");
      observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
