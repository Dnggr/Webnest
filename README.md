# Webnest

Websites for local businesses.

- Live site: [webnest-ph.vercel.app](https://webnest-ph.vercel.app)
- Copy on GitHub Pages: [dnggr.github.io/Webnest](https://dnggr.github.io/Webnest/)

## About

Webnest is a small team of information technology students at Colegio de San Gabriel Arcangel in Bulacan. We build simple, fast websites that help local businesses get found online, and you talk directly to the people doing the work.

We help with:

- Website development
- Online business promotion
- Product and service marketing
- Brand awareness
- Digital growth

## Mission

To empower business owners with accessible, creative and effective online promotion and marketing that helps their businesses reach more people and grow sustainably.

## Vision

To become a trusted digital marketing and web solutions team that helps businesses of all sizes thrive online through innovation, creativity and technology.

## How it works

Your website is online in about 7 days:

1. **We talk** (day 1): you tell us about your business, your customers and what you sell.
2. **We design** (days 2 to 3): you see how your website will look and tell us what to change.
3. **We build** (days 4 to 6): we build the site, add your photos and details, and test it on phones.
4. **You go live** (day 7): your website is online and ready to share.

There is no fixed price for now. You pay what fits your business, and we agree on the amount before we start.

## What we have built

| Project | What it is | Built by |
| --- | --- | --- |
| LinguaWave | Teaches beginners American Sign Language | Mark, Joshua and John Jewelry |
| [Dragoon](https://dragoon-six.vercel.app) | Multiplayer dragon game in the browser | Joshua |
| [RentMap](https://rentmap-rust.vercel.app) | Live map of places to stay in Luzon | Yoshi |
| [Build & Break](https://build-and-break-five.vercel.app) | Build a PC in 3D and fix broken ones | Whole team |
| [Rulve](https://rulve.vercel.app) | Solve a Rubik's cube step by step | Whole team |
| [NetLearning](https://netlearning.vercel.app) | Learn networking by doing | Whole team |

## Team

- John Joshua Manlangit, full-stack developer
- Mark Angelo Jocson, front-end developer
- Yoshiaki Matsumoto, developer, networking and systems
- John Jewelry Dela Cruz, developer

## Contact

- Messenger: [m.me/Webnest.Incorp](https://m.me/Webnest.Incorp)
- Email: incwebnest@gmail.com

## Site features

- Light and dark theme, including the top of the page. The first visit follows the device setting, and the toggle in the header remembers the choice.
- Content morphs into place as you scroll, with a progress bar at the top of the page. Motion is turned off when the device asks for reduced motion.
- Project cards open a popup with details and a link to the live site.
- Project screenshots show a loading skeleton until they appear.
- Works from 360px phones up to wide screens, with visible keyboard focus.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Before a commit, run `npm run lint` and `npm run build`.

## Where things live

- `lib/site.ts`: team, contact details, services, steps and projects. Edit copy here, not in components.
- `app/globals.css`: color and font tokens for both themes, and the animations.
- `components/`: one file per section of the page.
- `public/projects/`: project screenshots.
- `docs/AI_ACTIVITY.md`: shortcuts we took on purpose.

## Deploy

The site is static. Every push to `main` deploys to Vercel and to GitHub Pages through `.github/workflows/pages.yml`.

## Built with

Next.js, React, TypeScript and Tailwind CSS.
