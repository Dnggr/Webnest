# AI activity

- ponytail: no Webnest phone number yet; the phone and GCash row stays hidden until `site.phone` is set.
- ponytail: one page with anchor sections, no extra routes.
- ponytail: LinguaWave has no live link yet because linguawave.online fails over HTTPS; set `url` in `lib/site.ts` once it loads.
- ponytail: GitHub Pages is a second copy of the site; `site.url`, the canonical link and the share image still point to the Vercel site.
- ponytail: `cacheComponents` and `partialPrefetching` are off because static export does not support them and the metadata routes need `force-static`.
- ponytail: the Pages build serves images unresized through `lib/pages-image-loader.ts`, with the `/Webnest` base path written in it and in `next.config.ts`.
- ponytail: the scroll-linked morph is driven by a scroll listener in `components/scroll-reveal.tsx` so content near the page end can finish; the progress bar and hero drift use CSS scroll-driven animations and are skipped where `animation-timeline` is not supported.
- ponytail: VetFinder PH has no live link yet; set `url` in `lib/site.ts` once it is deployed.
