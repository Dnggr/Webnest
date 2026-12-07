import Image from "next/image";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 sm:px-8">
        <Image
          src="/logo.png"
          alt={site.name}
          width={568}
          height={360}
          className="h-20 w-auto dark:invert"
        />
        <p className="text-slate">{site.tagline}</p>
      </div>
    </footer>
  );
}
