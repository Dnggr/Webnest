# AI activity

- ponytail: no Webnest phone number yet; the phone and GCash row stays hidden until `site.phone` is set.
- ponytail: one page with anchor sections, no extra routes.
- ponytail: LinguaWave has no live link yet because linguawave.online fails over HTTPS; set `url` in `lib/site.ts` once it loads.
- ponytail: GitHub Pages is a second copy of the site; `site.url`, the canonical link and the share image still point to the Vercel site.
- ponytail: `cacheComponents` and `partialPrefetching` are off because static export does not support them and the metadata routes need `force-static`.
- ponytail: the Pages build serves images unresized through `lib/pages-image-loader.ts`, with the `/Webnest` base path written in it and in `next.config.ts`.
- ponytail: scroll effects use CSS scroll-driven animations with no JavaScript fallback; browsers without `animation-timeline` support show the content without the effect.
