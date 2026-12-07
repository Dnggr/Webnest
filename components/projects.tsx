import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/site";

export function Projects() {
  return (
    <section id="projects" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="reveal font-display text-4xl font-extrabold leading-none sm:text-5xl">
            What we have built
          </h2>
          <p className="reveal flex items-baseline gap-3 text-lg text-slate">
            <span className="font-display text-6xl font-extrabold leading-none text-ink">
              {projects.length}
            </span>
            projects built so far
          </p>
        </div>
        <ul className="mt-14 grid gap-12 border-t border-line pt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.map((project) => (
            <li key={project.name} className="reveal">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
