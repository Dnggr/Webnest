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
        <h2 className="font-display text-4xl font-extrabold leading-none text-indigo sm:text-5xl">
          Online in 7 days
        </h2>
        <ol className="mt-12 grid gap-8 lg:grid-cols-7 lg:gap-3">
          {steps.map((step) => (
            <li key={step.label} className={spans[step.days]}>
              <p className="w-fit rounded-full bg-indigo px-4 py-2 font-semibold text-white lg:w-auto">
                {step.label}
              </p>
              <h3 className="mt-5 font-display text-2xl font-bold">
                {step.name}
              </h3>
              <p className="mt-2 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
