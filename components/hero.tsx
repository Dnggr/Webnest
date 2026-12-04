"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ChatButton } from "@/components/chat-button";

const examples = [
  "Aling Nena's Bakery",
  "Kuya Jun's Lechon House",
  "Tita Baby's Salon",
];

const headline = "Your business deserves to be found online.".split(" ");

export function Hero() {
  const [typed, setTyped] = useState("");
  const [demo, setDemo] = useState(examples[0]);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = examples[0].length;
    let step = -1;
    let wait = 30;
    const timer = setInterval(() => {
      if (wait > 0) {
        wait -= 1;
        return;
      }
      length += step;
      setDemo(examples[word].slice(0, length));
      if (length === 0) {
        word = (word + 1) % examples.length;
        step = 1;
      } else if (length === examples[word].length) {
        step = -1;
        wait = 30;
        if (word === 0) clearInterval(timer);
      }
    }, 70);
    return () => clearInterval(timer);
  }, [touched]);

  const name = touched ? typed.trim() || examples[0] : demo;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "");

  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pb-28 lg:pt-16"
    >
      <div>
        <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.95] tracking-tight">
          {headline.map((word, index) => (
            <span key={index}>
              <span
                className="rise inline-block"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>
        <div className="rise" style={{ animationDelay: "600ms" }}>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-line">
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
            onFocus={() => setTouched(true)}
            placeholder={examples[0]}
            maxLength={40}
            autoComplete="off"
            className="mt-2 w-full max-w-md rounded-xl border-2 border-white bg-white px-4 py-3 text-lg text-ink placeholder:text-ink/50"
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.messenger}
              className="lift inline-block rounded-full bg-white px-7 py-4 text-lg font-bold text-ink hover:bg-line"
            >
              Message us on Messenger
            </a>
            <ChatButton className="lift inline-flex items-center gap-3 rounded-full border-2 border-white px-7 py-4 text-lg font-bold hover:bg-coal" />
          </div>
        </div>
      </div>

      <div
        aria-live={touched ? "polite" : "off"}
        className="land overflow-hidden rounded-2xl bg-white text-ink shadow-[12px_12px_0_var(--color-silver)]"
      >
        <div className="flex items-center gap-3 border-b border-line bg-mist px-4 py-3">
          <span className="relative h-3 w-3 shrink-0">
            <span className="ping absolute inset-0 rounded-full bg-ink" />
            <span className="absolute inset-0 rounded-full bg-ink" />
          </span>
          <span className="min-w-0 flex-1 truncate rounded-full bg-white px-4 py-1 text-sm">
            {slug || "yourbusiness"}.com
          </span>
          <span className="text-sm font-semibold">Online</span>
        </div>
        <div className="px-6 py-10 sm:px-10 sm:py-14">
          <p className="min-h-[2em] break-words font-display text-4xl font-extrabold leading-none sm:text-5xl">
            {name}
            {!touched && (
              <span aria-hidden="true" className="caret font-normal">
                |
              </span>
            )}
          </p>
          <p className="mt-4 text-lg text-slate">
            Open today. Find us, see what we offer and send a message.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-coal px-5 py-2 font-semibold text-white">
              See our products
            </span>
            <span className="rounded-full border-2 border-coal px-5 py-2 font-semibold text-coal">
              Get directions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
