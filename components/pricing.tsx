export function Pricing() {
  return (
    <section id="pricing" className="always-dark bg-graphite text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="reveal font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight">
          Pay what you can.
        </h2>
        <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-line">
          We are a new team, so for now there is no fixed price. You decide
          what your website is worth to you.
        </p>
        <dl className="mt-12 grid gap-10 border-t border-stone pt-10 md:grid-cols-2">
          <div className="reveal">
            <dt className="font-display text-2xl font-bold">
              Any amount
            </dt>
            <dd className="mt-3 max-w-md leading-relaxed text-line">
              Pay the amount that fits your business. We agree on it with you
              before we start, so there are no surprises.
            </dd>
          </div>
          <div className="reveal">
            <dt className="font-display text-2xl font-bold">
              A word of mouth
            </dt>
            <dd className="mt-3 max-w-md leading-relaxed text-line">
              If you like your website, tell other business owners about us.
              That is how we grow.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
