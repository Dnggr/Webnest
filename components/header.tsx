import Image from "next/image";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
  { href: "#projects", label: "Projects" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
];

export function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
      <a href="#top">
        <Image
          src="/logo-mark.png"
          alt={site.name}
          width={345}
          height={160}
          priority
          className="h-9 w-auto dark:invert"
        />
      </a>
      <nav aria-label="Main" className="flex items-center gap-4 md:gap-7">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden text-line underline-offset-4 hover:text-white hover:underline md:block"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="lift rounded-full border-2 border-white px-4 py-2 font-semibold hover:bg-white hover:text-ink"
        >
          Message us
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
