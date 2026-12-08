"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

type Project = {
  name: string;
  image: string;
  kind: string;
  text: string;
  tools: string;
  by: string;
  url: string;
};

function Frame({
  project,
  sizes,
  alt,
}: {
  project: Project;
  sizes: string;
  alt: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-line bg-mist px-4 py-2.5"
      >
        <span className="flex shrink-0 gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-silver" />
          <span className="h-2.5 w-2.5 rounded-full bg-silver" />
          <span className="h-2.5 w-2.5 rounded-full bg-silver" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-xs text-slate">
          {project.url ? new URL(project.url).host : project.name.toLowerCase()}
        </span>
      </div>
      <Image
        src={project.image}
        alt={alt}
        width={1264}
        height={790}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={`aspect-[1264/790] h-auto w-full ${loaded ? "" : "skeleton"}`}
      />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="lift group block w-full cursor-pointer rounded-2xl text-left"
      >
        <span className="block rounded-2xl transition-shadow group-hover:shadow-[8px_8px_0_var(--color-silver)]">
          <Frame
            project={project}
            sizes="(min-width: 1024px) 33vw, 100vw"
            alt=""
          />
        </span>
        <span className="mt-5 flex items-end justify-between gap-4">
          <span>
            <span className="block text-sm font-semibold text-slate">
              {project.kind}
            </span>
            <span className="mt-1 block font-display text-2xl font-bold">
              {project.name}
            </span>
          </span>
          <span className="shrink-0 font-semibold underline underline-offset-4 group-hover:text-stone">
            Details
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100%-2.5rem)] max-w-5xl rounded-3xl bg-paper p-0 text-ink backdrop:bg-ink/70 dark:backdrop:bg-paper/80"
      >
        <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-10">
          <Frame
            project={project}
            sizes="(min-width: 1024px) 600px, 100vw"
            alt={`Screenshot of ${project.name}`}
          />
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-slate">{project.kind}</p>
                <h3
                  id={titleId}
                  className="mt-1 break-words font-display text-2xl font-extrabold leading-none sm:text-4xl"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="shrink-0 rounded-full border-2 border-ink px-4 py-1.5 font-semibold hover:bg-ink hover:text-white"
              >
                Close
              </button>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              {project.text}
            </p>
            <dl className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="text-sm font-semibold text-slate">Built by</dt>
                <dd className="mt-1">{project.by}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate">Made with</dt>
                <dd className="mt-1">{project.tools}</dd>
              </div>
            </dl>
            {project.url && (
              <a
                href={project.url}
                className="lift mt-8 inline-block rounded-full bg-ink px-6 py-3 font-bold text-white hover:bg-graphite"
              >
                Visit the site
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
