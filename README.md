# GutWise

A static content site for the low-FODMAP / IBS niche, built with Astro and Tailwind CSS and designed to deploy to Cloudflare Pages at `gutwise.nexudel.com`.

Calm, evidence-based recipes and phase guides for people managing IBS — with tested portion limits on every recipe, structured data throughout, and WCAG 2.1 AA compliance enforced in CI.

---

## Before deploying publicly

Nothing in this repository is fabricated. There are no invented testimonials and no affiliate links — see [Monetisation](docs/reference.md#monetisation) for why, and what would have to happen to add either.

Two things still need a human before launch:

- **Imagery.** Every image in `public/images/` is a generated abstract SVG placeholder. The `imageAlt` text in the content describes the *intended photograph*, so it will be correct once real photos replace the placeholders — but it does not describe the placeholders themselves. See [Replacing the imagery](docs/reference.md#replacing-the-imagery).
- **Medical content.** The recipes, guides and food reference reflect widely published Monash-aligned guidance, but nothing here has been reviewed by a registered dietitian. Have a qualified professional review the content before publishing health information at scale.
- **The food reference is compiled, not measured.** `src/data/foods.json` carries 126 entries, each rendered as its own page. The thresholds come from published guidance rather than our own laboratory testing, and Monash revises its figures as new data arrives. Every food page and the index say so and point at the Monash app as the authority. A dietitian review should cover this file specifically — it is the highest-traffic, highest-consequence content on the site, since people read it while deciding what to buy.

There is still a guard rail for sample content: any content file marked `placeholder: true` in its frontmatter is printed by `npm run check:site` on **every build** until the flag is cleared. Nothing currently carries it.

---

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | [Astro 7](https://astro.build) (`output: 'static'`) | Zero JS by default; the whole site ships ~4 KB of script |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite` | Design tokens live in `@theme` in `src/styles/global.css` |
| Content | Astro content collections (Markdown + a JSON data collection) | Schema-validated at build time — bad frontmatter fails the build |
| Hosting | Cloudflare Pages | Static assets at the edge, plus two Pages Functions for the forms |
| Forms | Cloudflare Pages Functions + Turnstile | No database, no backend to maintain |
| Email | ConvertKit / Mailchimp, via `/api/subscribe` | Validated and forwarded; nothing stored on our side |
| Monetisation | None | No affiliate links, no sponsorship, no ads — see below |
| Lead magnet | Generated PDF (`pdfkit`) | Built from source, so the file and the copy cannot drift |
| Social images | `satori` + `@resvg/resvg-js` at build time | A custom OG image per page, generated deterministically |
| Analytics | GA4 (consent-gated) + Cloudflare Web Analytics | Cookieless baseline; GA4 only after opt-in |

No user accounts, no database, no server-side state. That is a deliberate choice: it removes entire categories of vulnerability rather than mitigating them.

---

## Run

```bash
npm install
```

```bash
npm run dev
```

The dev server runs at `http://localhost:4321`. No environment variables are needed for local development — analytics, Turnstile and the newsletter form all degrade gracefully when unset.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static build to `dist/`, then generates `dist/_headers` |
| `npm run preview` | Serve the built output locally |
| `npm run check` | Types of the site and the Pages Functions, colour contrast, tests: what GitHub runs first |
| `npm run check:types` | `astro check` — TypeScript and template diagnostics |
| `npm run check:functions` | Type-checks the Pages Functions against the Workers runtime |
| `npm run check:contrast` | Asserts all 31 colour pairs against WCAG 2.1 AA |
| `npm run check:site` | Audits the built `dist/` for SEO, a11y and structured data |
| `npm run verify` | Build + both checks. Run this before every deploy |
| `npm run images` | Regenerates the placeholder art, favicon and touch icons |
| `npm run kit` | Rebuilds the Starter Kit PDF (`DEBUG_LAYOUT=1` for a fill report) |
| `npm run audit:deps` | Fails on high/critical advisories in runtime deps |

## Check

```bash
npm run check    # types, contrast, tests
npm run verify   # build, then the audit of the built site
```

GitHub runs both on every push to `main` and on every pull request.

## Deploy

A push to `main` that passes every check is deployed by GitHub, never by Cloudflare's own Git connection: [docs/deploying.md](docs/deploying.md).
**State on 2026-12-27:** complete, but offline: `gutwise.nexudel.com` has no DNS record.

## More

[docs/reference.md](docs/reference.md): lead magnet, money, security, accessibility, content, structure, SEO, and the reasons for each.

## Licence

Code is MIT (see `LICENSE`). Site content in `src/content/` and `src/data/` is not covered by that licence.
