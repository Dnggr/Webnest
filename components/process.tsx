import { steps } from "@/lib/site";

const spans: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

export function Process() {
  return (
    <section id="process" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="reveal font-display text-4xl font-extrabold leading-none sm:text-5xl">
          Online in about 7 days
        </h2>
        <ol className="mt-12 grid gap-8 lg:grid-cols-7 lg:gap-3">
          {steps.map((step, index) => (
            <li key={step.label} className={`reveal ${spans[step.days]}`}>
              <p
                className="wipe w-fit rounded-full bg-graphite px-4 py-2 font-semibold text-white lg:w-auto"
                style={{ animationDelay: `${index * 250}ms` }}
              >
                {step.label}
              </p>
              <h3 className="mt-5 font-display text-2xl font-bold">
                {step.name}
              </h3>
              <p className="mt-2 leading-relaxed text-slate">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
