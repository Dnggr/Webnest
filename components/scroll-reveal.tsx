"use client";

import { useEffect } from "react";

function pageTop(element: HTMLElement) {
  let top = 0;
  for (
    let node: HTMLElement | null = element;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    top += node.offsetTop;
  }
  return top;
}

export function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.replace("armed", "seen");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const label of document.querySelectorAll(".wipe")) {
      label.classList.add("armed");
      observer.observe(label);
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => observer.disconnect();
    }

    const items = [...document.querySelectorAll<HTMLElement>(".reveal")];
    let tops = items.map(pageTop);
    let frame = 0;

    function update() {
      frame = 0;
      const view = window.innerHeight;
      const last = document.documentElement.scrollHeight - view;
      items.forEach((item, index) => {
        const top = tops[index] - window.scrollY;
        const lowest = tops[index] - last;
        const end = Math.max(view * 0.6, lowest);
        const progress =
          end >= view
            ? 1
            : Math.min(1, Math.max(0, (view - top) / (view - end)));
        const eased = 1 - (1 - progress) ** 2;
        item.style.setProperty("--p", eased.toFixed(3));
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      tops = items.map(pageTop);
      schedule();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    update();

    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
