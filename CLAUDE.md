# Webnest rules

## Code
- No comments in any code file.
- Build the simplest thing that works. No abstractions, wrappers or options nobody asked for.
- Ask before adding a dependency.
- TypeScript strict, no `any`.
- Server components by default. Add `"use client"` only where there is interaction.
- `npm run lint` and `npm run build` must pass before a commit.
- Record a deliberate shortcut as a `ponytail: <reason>` line in `docs/AI_ACTIVITY.md`.

## Scope
- The site is static. No backend, database or login unless we agree on it first.
- Team name, contact details and services copy live in `lib/site.ts` only. Never hard-code them in a component.
- No secrets in the repo.

## Design
- Colors and fonts come from the tokens in `app/globals.css`. No one-off hex values.
- Mobile first. Every section must work at 360px wide.
- Semantic HTML, visible keyboard focus, alt text on images, reduced motion respected.
- Images go through `next/image`.

## Copy
- Plain language, sentence case.
- No invented testimonials, client names, statistics or promises we cannot keep.

## Git and deploy
- Commit only when asked.
- Never push or deploy to production without asking.

@AGENTS.md
