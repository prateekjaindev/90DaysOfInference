# 90 Days of Inference

A public learning journey and free resource set on serving LLMs in production, for DevOps, platform, and SRE engineers.

- Site: https://90daysofinference.com
- Built by: Prateek Jain ([X](https://x.com/prateekjain) · [GitHub](https://github.com/prateekjaindev) · [LinkedIn](https://www.linkedin.com/in/prateekjaindev/))

## Roadmap

1. **Days 1–20 · Foundations** — tokens, prefill and decode, KV cache, GPU memory, latency metrics
2. **Days 21–45 · Serving engines** — vLLM, SGLang, batching, prefix caching, quantization
3. **Days 46–70 · Production** — GPUs on Kubernetes, autoscaling, routing, observability, load testing, cost per token
4. **Days 71–85 · Scaling** — speculative decoding, multi-GPU, prefill/decode disaggregation
5. **Days 86–90 · Capstone** — deploy, benchmark and write up a full setup

This roadmap may change as the project progresses.

## Stack

- Static [Astro](https://astro.build) site with TypeScript (`strict`)
- Tailwind CSS v4 via `@tailwindcss/vite`
- Self-hosted fonts (`@fontsource/space-grotesk`, `@fontsource/ibm-plex-mono`)
- Typed content collection (`days`) for upcoming daily entries
- Zero UI frameworks, analytics, cookies, or third-party scripts

## Run locally

Requires Node `>=22.23.4` (pinned in `.nvmrc`) and npm.

```bash
npm ci
npm run dev
```

Useful scripts:

- `npm run dev` — start the local dev server
- `npm run check` — run Astro and TypeScript type checks
- `npm run build` — build static output to `dist/`
- `npm run preview` — preview the production build locally

## Configuration

All site details, social links, author info, roadmap phases, and status strings live in [`src/config/site.ts`](src/config/site.ts).

## Adding a day later

The typed content collection lives in `src/content/days/` (schema defined in `src/content.config.ts`). Create a Markdown file such as `src/content/days/day-01.md`:

```markdown
---
day: 1
title: "What a token actually is"
phase: "foundations"
summary: "Short summary of the day."
publishedDate: 2026-12-20
tags: ["tokens", "foundations"]
draft: false
---

Lesson notes go here.
```

Rules enforced by the schema and build:

- `day`: integer from `1` to `90`, unique across all published entries
- `phase`: one of `foundations`, `serving-engines`, `production`, `scaling`, `capstone`
- `draft: true` entries are excluded from the published count and progress grid

The hero status line (`Day X of 90.`) and the 90-cell progress ledger update automatically at build time.

## Deployment

This project deploys to Vercel as a fully static Astro site (no Vercel adapter or serverless functions).

- Branches:
  - `main` — production (`https://90daysofinference.com`)
  - `dev` — staging/preview (Vercel preview URL)
- Framework preset: `Astro`
- Build command: `npm run build`
- Output directory: `dist`
- Node version: pinned via `.nvmrc` (`22.23.4`) and `package.json` `engines`
- Security headers: configured in [`vercel.json`](vercel.json)

GitHub Actions (`.github/workflows/ci.yml`) runs `npm run check` and `npm run build` on pull requests and pushes to `main` and `dev`.

## Licence

- Code: [MIT](LICENSE)
- Lessons and other content in `src/content/`: [CC BY 4.0](src/content/LICENSE). Share and adapt them with credit to Prateek Jain.
