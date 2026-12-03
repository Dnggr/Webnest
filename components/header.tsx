import { site } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
];

export function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
      <a href="#top" className="font-display text-2xl font-extrabold">
        {site.name}
      </a>
      <nav aria-label="Main" className="flex items-center gap-7">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden underline-offset-4 hover:underline md:block"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="lift rounded-full border-2 border-white px-4 py-2 font-semibold hover:bg-white hover:text-indigo"
        >
          Message us
        </a>
      </nav>
    </header>
  );
}
