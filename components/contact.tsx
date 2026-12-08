import { site } from "@/lib/site";

const link =
  "font-display text-2xl font-bold underline underline-offset-4 hover:text-line sm:text-3xl";

export function Contact() {
  return (
    <section id="contact" className="always-dark bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight">
          Tell us about your business.
        </h2>
        <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-line">
          Message us and we will reply with what your website could look like
          and what it takes to get it online.
        </p>
        <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-8">
          <div className="reveal">
            <dt className="font-semibold text-silver">Messenger</dt>
            <dd className="mt-1">
              <a href={site.messenger} className={link}>
                Message our page
              </a>
            </dd>
          </div>
          <div className="reveal">
            <dt className="font-semibold text-silver">Email</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${site.email}`}
                className={`${link} break-words`}
              >
                {site.email.split("@")[0]}@<wbr />
                {site.email.split("@")[1]}
              </a>
            </dd>
          </div>
          {site.phone && (
            <div className="reveal">
              <dt className="font-semibold text-silver">Phone and GCash</dt>
              <dd className="mt-1">
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className={link}
                >
                  {site.phone}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
