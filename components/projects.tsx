import Image from "next/image";
import { projects } from "@/lib/site";

export function Projects() {
  return (
    <section id="projects" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="font-display text-4xl font-extrabold leading-none sm:text-5xl">
          What we have built
        </h2>
        <p className="mt-6 flex items-baseline gap-3 text-lg text-slate">
          <span className="font-display text-6xl font-extrabold leading-none text-ink">
            {projects.length}
          </span>
          projects built so far
        </p>
        <ul className="mt-14 grid items-start gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.name}>
              <details>
                <summary className="lift block cursor-pointer list-none overflow-hidden rounded-2xl border border-line bg-white [&::-webkit-details-marker]:hidden">
                  <Image
                    src={project.image}
                    alt={`${project.name}, ${project.kind.toLowerCase()}`}
                    width={1264}
                    height={790}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-auto w-full"
                  />
                  <span className="sr-only">Show details</span>
                </summary>
                <div className="pt-5">
                  <p className="font-semibold text-stone">{project.kind}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{project.name}</h3>
                  <p className="mt-4 leading-relaxed text-slate">{project.text}</p>
                  <p className="mt-4 leading-relaxed text-slate">
                    Built by {project.by} with {project.tools}.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {project.url && (
                      <a
                        href={project.url}
                        className="font-semibold underline underline-offset-4 hover:text-stone"
                      >
                        Visit the site
                      </a>
                    )}
                    {project.code && (
                      <a
                        href={project.code}
                        className="font-semibold underline underline-offset-4 hover:text-stone"
                      >
                        See the code
                      </a>
                    )}
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
