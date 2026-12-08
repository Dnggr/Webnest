import { team } from "@/lib/site";

export function Team() {
  return (
    <section id="team" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="reveal font-display text-4xl font-extrabold leading-none sm:text-5xl">
          Who builds your website
        </h2>
        <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-slate">
          We are information technology students at Colegio de San Gabriel
          Arcangel in Bulacan. You talk directly to the people doing the work.
        </p>
        <ul className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <li key={member.name} className="reveal">
              <h3 className="font-display text-2xl font-bold">{member.name}</h3>
              <p className="mt-1 font-semibold text-stone">{member.role}</p>
              <p className="mt-4 leading-relaxed text-slate">{member.text}</p>
              <p className="mt-4 leading-relaxed text-slate">
                Works with {member.tools}.
              </p>
              {member.github && (
                <a
                  href={member.github}
                  className="mt-4 inline-block font-semibold underline underline-offset-4 hover:text-stone"
                >
                  GitHub profile
                </a>
              )}
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="mt-4 inline-block break-words font-semibold underline underline-offset-4 hover:text-stone"
                >
                  {member.email.split("@")[0]}@<wbr />
                  {member.email.split("@")[1]}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
