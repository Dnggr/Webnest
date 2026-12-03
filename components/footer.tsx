import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-5 py-8 sm:px-8">
        <p className="font-display text-xl font-extrabold">{site.name}</p>
        <p>{site.tagline}</p>
      </div>
    </footer>
  );
}
