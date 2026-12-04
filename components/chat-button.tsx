"use client";

import type { MouseEvent } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    Tawk_API?: { maximize?: () => void };
  }
}

export function ChatButton({ className }: { className: string }) {
  if (!site.tawk.propertyId || !site.tawk.widgetId) return null;

  function open(event: MouseEvent<HTMLAnchorElement>) {
    const maximize = window.Tawk_API?.maximize;
    if (!maximize) return;
    event.preventDefault();
    maximize();
  }

  return (
    <a href={site.messenger} onClick={open} className={className}>
      <span aria-hidden="true" className="relative h-2.5 w-2.5 shrink-0">
        <span className="ping absolute inset-0 rounded-full bg-current" />
        <span className="absolute inset-0 rounded-full bg-current" />
      </span>
      Chat with us now
    </a>
  );
}
