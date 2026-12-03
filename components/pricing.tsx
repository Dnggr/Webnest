export function Pricing() {
  return (
    <section id="pricing" className="bg-indigo text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight">
          Pay what you can.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          We are a new team, so for now there is no fixed price. You decide
          what your website is worth to you.
        </p>
        <dl className="mt-12 grid gap-10 border-t border-white/30 pt-10 md:grid-cols-2">
          <div>
            <dt className="font-display text-2xl font-bold text-mango">
              Any amount
            </dt>
            <dd className="mt-3 max-w-md leading-relaxed">
              Pay the amount that fits your business. We agree on it with you
              before we start, so there are no surprises.
            </dd>
          </div>
          <div>
            <dt className="font-display text-2xl font-bold text-mango">
              A word of mouth
            </dt>
            <dd className="mt-3 max-w-md leading-relaxed">
              If you like your website, tell other business owners about us.
              That is how we grow.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
