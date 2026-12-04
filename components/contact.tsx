import { site } from "@/lib/site";
import { ChatButton } from "@/components/chat-button";

const link =
  "font-display text-2xl font-bold underline underline-offset-4 hover:text-line sm:text-3xl";

export function Contact() {
  return (
    <section id="contact" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight">
          Tell us about your business.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-line">
          Message us and we will reply with what your website could look like
          and what it takes to get it online.
        </p>
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          <div>
            <dt className="font-semibold text-silver">Messenger</dt>
            <dd className="mt-1">
              <a href={site.messenger} className={link}>
                Message our page
              </a>
            </dd>
          </div>
          {site.tawk.propertyId && site.tawk.widgetId && (
            <div>
              <dt className="font-semibold text-silver">Live chat</dt>
              <dd className="mt-1">
                <ChatButton
                  className={`${link} inline-flex items-center gap-3`}
                />
              </dd>
            </div>
          )}
          <div>
            <dt className="font-semibold text-silver">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${site.email}`} className={`${link} break-all`}>
                {site.email}
              </a>
            </dd>
          </div>
          {site.phone && (
            <div>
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
