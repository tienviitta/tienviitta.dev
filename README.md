# tienviitta.dev

Minimal personal landing page. Plain static HTML, no build step.

## Contents

```
index.html                 the page (inline CSS, no JS, no external requests)
assets/favicon.svg         signpost icon (same as avatar.svg)
assets/apple-touch-icon.png 180×180
assets/avatar.svg / .png   signpost avatar, 400×400 (+ avatar@2x.png 800×800)
assets/avatar-qam.svg/.png alternative QAM-arrow avatar, 400×400 (not used on the page)
assets/banner.svg / .png   1500×500 header, also used as the og:image link preview
```

Colours: blue `#0A54A6`, ink `#12161C`, muted `#4A5563`, paper `#F4F6F9`, accent yellow `#FFC21A` (QAM avatar).

## Deploy (Cloudflare, static assets)

1. Cloudflare dashboard → Workers & Pages → Create → connect the GitHub repo.
2. No framework, no build command; output directory is the repo root.
3. Project → Custom domains → add `tienviitta.dev` (and optionally `www.tienviitta.dev`).
   Cloudflare creates the DNS record and TLS certificate.
4. Do **not** touch the existing MX / TXT records used by Email Routing.
5. `.dev` is HSTS-preloaded, so the site only works over HTTPS (Cloudflare handles this).

Every push to the default branch redeploys.

## Later ideas

- Blog/notes section (e.g. Astro or Eleventy), or publish Slidev reading-note exports under `/notes/`.
- Project pages: triada.
- After 4.1.2027: update bio with the new role.
