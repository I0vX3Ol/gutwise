# Rules for this project

A static site about the low-FODMAP diet (Astro, Tailwind, two Cloudflare Pages Functions). Read `README.md` first; the reasons are in `docs/reference.md`.

- It is about health: never invent a portion limit, a food's rating, a testimonial or a review. Every figure needs a published source.
- No affiliate link and no paid placement without first changing `/funding/`, the about page and the privacy policy.
- Colours only from the tokens in `src/styles/global.css`; `npm run check:contrast` must pass.
- No inline script that the header generator does not hash; no new third-party request without consent.
- Fields of a form are listed in `functions/api/`; anything else is dropped. The spam check fails closed.
- Before a push: `npm run check && npm run verify`. A push to `main` goes live.
- Secrets only in GitHub and Cloudflare, never in a file.
