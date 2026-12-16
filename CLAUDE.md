## Agent skills

### Issue tracker

GitHub Issues in `tienviitta/tienviitta.dev`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Commands

- `pnpm verify`: lint, format check, build and a Wrangler deploy dry run. Run it before opening a PR.
- Stop the dev server with `pnpm exec astro dev stop` (check with `pnpm exec astro dev status`). Don't kill it by process name.
