export function About() {
  return (
    <section id="about" className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="reveal font-display text-4xl font-extrabold leading-none sm:text-5xl">
          About our team
        </h2>
        <p className="reveal mt-8 max-w-3xl font-display text-2xl font-medium leading-snug sm:text-3xl">
          We believe every business deserves to be recognized and discovered.
          More than promoting businesses, we aim to be a reliable digital
          partner for the people who own them.
        </p>
        <div className="mt-14 grid gap-10 border-t border-silver pt-10 md:grid-cols-3">
          <div className="reveal">
            <h3 className="font-display text-2xl font-bold">Our mission</h3>
            <p className="mt-3 leading-relaxed text-slate">
              To empower business owners with accessible, creative and effective
              online promotion and marketing that helps their businesses reach
              more people and grow sustainably.
            </p>
          </div>
          <div className="reveal">
            <h3 className="font-display text-2xl font-bold">Our vision</h3>
            <p className="mt-3 leading-relaxed text-slate">
              To become a trusted digital marketing and web solutions team that
              helps businesses of all sizes thrive online through innovation,
              creativity and technology.
            </p>
          </div>
          <div className="reveal">
            <h3 className="font-display text-2xl font-bold">Our commitment</h3>
            <p className="mt-3 leading-relaxed text-slate">
              We turn business ideas into digital opportunities, helping owners
              build a stronger online presence, connect with their audience and
              grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
