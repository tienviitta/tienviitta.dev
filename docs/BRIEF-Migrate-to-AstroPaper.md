Brief: Migrate tienviitta.dev to AstroPaper


1. Objective

Convert the existing static landing page (tienviitta.dev) into a fast, static Markdown blog using the AstroPaper template (satnaing/astro-paper), complete with LaTeX math rendering for DSP/L1 wireless engineering posts and deployed via Cloudflare Workers Static Assets (wrangler.jsonc).

2. Current Site Context & Brand Identity

Preserve the existing personal branding, copy, and assets from the current repository:
• Site Title: Tienviitta Dev
• Production URL: https://tienviitta.dev
• Author: Tienviitta Dev (Northern Finland)
• Bio / Hero Copy:Wireless radio & baseband architect. 30+ years of L1 algorithms, SoCs and radio systems. Now learning agentic engineering.Tienviitta is Finnish for “signpost”: pointing to what I learn along the way.
• Avatar / Logo: assets/avatar.png (Signpost logo with a sine wave — move to public/assets/avatar.png and wire into the hero section, favicon, and default OpenGraph image).
• Social & Contact Links:
	• X (Twitter) — extract exact URL from existing index.html
	• GitHub — extract exact URL from existing index.html
	• Email: contact@tienviitta.dev

3. Technical Requirements


A. AstroPaper Setup & Branding

• Template: Latest AstroPaper (satnaing/astro-paper).
• Rendering Mode: Pure static (output: 'static'). Do not install SSR adapters unless needed; Cloudflare Workers will serve pre-built static assets directly from ./dist.
• Site Config (src/config.ts & src/constants.ts):
	• Set website: "https://tienviitta.dev", author: "Tienviitta Dev", title: "Tienviitta Dev", and desc to the bio copy above.
	• Configure SOCIALS with X, GitHub, and Mail (mailto:contact@tienviitta.dev) using the exact profile URLs from the current index.html.
• Pages:
	• src/pages/index.astro: Display the avatar.png logo, bio copy, Finnish etymology note, and social links cleanly in the hero section above the Recent/Featured Posts feed.
	• src/pages/about.md: Populate with the author's background in wireless radio/baseband architecture and agentic engineering.

B. LaTeX Math Pipeline (remark-math + rehype-katex)

• Install remark-math, rehype-katex, and katex.
• Configure markdown.remarkPlugins and markdown.rehypePlugins in astro.config.ts (or .mjs) to enable both inline ($...$) and block ($$...$$) math equations.
• Import KaTeX CSS (katex/dist/katex.min.css) in the base layout (src/layouts/Layout.astro) so equations render cleanly in both light and dark themes.
• Verify horizontal overflow handling (overflow-x: auto on .katex-display) so wide DSP/signal processing equations do not break mobile viewports.

C. Cloudflare Workers Static Assets (wrangler.jsonc)

• Preserve or update wrangler.jsonc (or wrangler.toml if already present in the repo) to serve Astro's static build output from ./dist:jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "tienviitta-dev",
  "compatibility_date": "2026-12-16",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  }
}
Use code with caution.
• Ensure package.json includes convenient deploy/preview scripts (wrangler dev and wrangler deploy) compatible with the existing Workers setup.

D. Content & Starter Draft

• Remove AstroPaper's default placeholder/demo blog posts.
• Create one unpublished draft post (draft: true) in src/data/blog/ (or src/content/blog/ depending on AstroPaper version) serving as a reference template with:
	• Standard frontmatter (title, pubDatetime, description, tags, draft: true).
	• Sample inline and block LaTeX equations (e.g., OFDM / Shannon capacity formula) to verify KaTeX rendering during local npm run dev testing.

4. Execution Steps

1. Inspect the current workspace to read existing index.html, wrangler.jsonc/wrangler.toml, and assets/avatar.png before modifying files.
2. Initialize AstroPaper in the repository while preserving git history and existing Cloudflare Worker naming/bindings.
3. Install remark-math, rehype-katex, and katex, and configure astro.config.ts and Layout.astro.
4. Migrate brand identity, social links, avatar.png, hero copy, and /about page.
5. Configure wrangler.jsonc for ./dist static assets with not_found_handling: "404-page" (matching AstroPaper's 404.html).
6. Remove demo posts, add the draft: true LaTeX reference template post, and run npx astro check and npm run build to verify a clean zero-error build.
