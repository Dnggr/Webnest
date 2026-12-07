import { services } from "@/lib/site";

export function Services() {
  return (
    <section
      id="services"
      className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_2fr] lg:py-28"
    >
      <h2 className="reveal font-display text-4xl font-extrabold leading-none sm:text-5xl">
        What we do
      </h2>
      <ul className="border-t border-line">
        {services.map((service) => (
          <li
            key={service.name}
            className="reveal grid gap-2 border-b border-line py-6 sm:grid-cols-2 sm:gap-8"
          >
            <h3 className="font-display text-2xl font-bold">{service.name}</h3>
            <p className="leading-relaxed text-slate">{service.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
