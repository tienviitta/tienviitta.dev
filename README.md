# tienviitta.dev

Personal blog of Tienviitta Dev, built with [Astro](https://astro.build/) and the [AstroPaper](https://github.com/satnaing/astro-paper) theme (MIT, see [LICENSE](LICENSE)). Static site, served from Cloudflare Workers static assets.

## Commands

Requires Node 22.23.4 or newer and pnpm.

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `pnpm install`         | Install dependencies                                          |
| `pnpm dev`             | Local dev server on http://localhost:4321 (shows draft posts) |
| `pnpm build`           | Type-check, build to `dist/`, and generate the search index   |
| `pnpm preview`         | Serve the built `dist/` locally                               |
| `pnpm wrangler:dev`    | Run the built site in the local Workers runtime               |
| `pnpm wrangler:deploy` | Build and deploy to Cloudflare                                |

## Writing posts

Posts are Markdown or MDX files in `src/content/posts/`. Frontmatter:

```yaml
---
title: "Post title"
pubDatetime: 2026-12-16T12:00:00+02:00
description: "One-line summary for search and link previews."
tags:
  - dsp
draft: true # drafts show in `pnpm dev` but are not published
---
```

The About page is `src/content/pages/about.md`. Site settings (title, socials, OG image) are in `astro-paper.config.ts`. The hero on the home page is in `src/pages/index.astro`.

## Math

Inline math goes between single dollar signs (`$E = mc^2$`). Block math goes between double dollar signs on their own lines. KaTeX renders both at build time, and wide block equations scroll sideways on narrow screens. KaTeX is set up in `astro.config.ts` (remark-math and rehype-katex) and `src/custom/Head.astro`.

## Deploy (Cloudflare Workers, static assets)

The site is built by Cloudflare on every push to `main`. Wrangler serves `dist/` as static assets, and `wrangler.jsonc` sets the custom domain `tienviitta.dev`.

One-time setup in the Cloudflare dashboard:

1. Workers & Pages → Create → connect this GitHub repository.
2. Build command: `pnpm build`. Deploy command: `npx wrangler deploy`. Root directory: the repository root.
3. Node.js 22.23.4 or newer (the default build image is fine if it is at least this version).
4. Project → Custom domains → add `tienviitta.dev` (and optionally `www.tienviitta.dev`). Cloudflare creates the DNS record and TLS certificate.
5. Do **not** touch the existing MX / TXT records used by Email Routing.

`.dev` is HSTS-preloaded, so the site only works over HTTPS (Cloudflare handles this).

## Agent workflow

Project conventions for the engineering skills are in `CLAUDE.md` and `docs/agents/`.
