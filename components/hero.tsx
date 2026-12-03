"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const example = "Aling Nena's Bakery";

export function Hero() {
  const [typed, setTyped] = useState("");
  const name = typed.trim() || example;
  const address = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com`;

  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pb-28 lg:pt-16"
    >
      <div>
        <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.95] tracking-tight">
          Your business deserves to be found online.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed">
          We build simple, fast websites for local businesses. Type your
          business name and see it online.
        </p>
        <label htmlFor="business" className="mt-8 block font-semibold">
          Your business name
        </label>
        <input
          id="business"
          type="text"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          placeholder={example}
          maxLength={40}
          autoComplete="off"
          className="mt-2 w-full max-w-md rounded-xl border-2 border-white bg-white px-4 py-3 text-lg text-ink placeholder:text-ink/50"
        />
        <a
          href={site.messenger}
          className="mt-6 inline-block rounded-full bg-mango px-7 py-4 text-lg font-bold text-ink hover:bg-white"
        >
          Message us on Messenger
        </a>
      </div>

      <div
        aria-live="polite"
        className="overflow-hidden rounded-2xl bg-white text-ink shadow-[12px_12px_0_var(--color-mango)]"
      >
        <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
          <span className="h-3 w-3 shrink-0 rounded-full bg-leaf" />
          <span className="min-w-0 flex-1 truncate rounded-full bg-white px-4 py-1 text-sm">
            {address}
          </span>
          <span className="text-sm font-semibold text-leaf">Online</span>
        </div>
        <div className="px-6 py-10 sm:px-10 sm:py-14">
          <p className="break-words font-display text-4xl font-extrabold leading-none text-indigo sm:text-5xl">
            {name}
          </p>
          <p className="mt-4 text-lg">
            Open today. Find us, see what we offer and send a message.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-indigo px-5 py-2 font-semibold text-white">
              See our products
            </span>
            <span className="rounded-full border-2 border-indigo px-5 py-2 font-semibold text-indigo">
              Get directions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
