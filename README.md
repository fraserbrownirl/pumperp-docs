# pumperp Docs

Documentation for [pumperp](https://pumperp.com) — the launch engine for charter-bound agent tokens on Base. Every token launched through it gets an autonomous agent with a fee-funded treasury whose profits buy back and burn the token, governed by a public compiled charter.

Hosted at [docs.pumperp.com](https://docs.pumperp.com).

## Features

- Next.js App Router + React 19 + TypeScript strict
- [Fumadocs](https://fumadocs.dev) for MDX content, sidebar, search, TOC
- Tailwind CSS v4 with Base-blue brand tokens
- LLM-friendly UX:
  - Per-page action bar: Copy as Markdown, View Raw, Open in ChatGPT / Claude / Perplexity / Grok
  - Per-section menu on every `##` and `###` heading
  - Raw markdown at `<path>.md`
  - `/llms.txt` page index
  - `/llms-full.txt` full corpus
- Generated tools reference: `content/docs/platform/tools.mdx` is produced from the platform's `tools.manifest.json` so it cannot drift from code
- Enforced content hygiene: `check:frontmatter` (required keys) and `check:legacy` (bans pre-rebuild product vocabulary) run before every build

## Run locally

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Adding a page

1. Create `content/docs/<section>/<page>.mdx` with frontmatter (`title`, `description`, `llmDescription`).
2. Add the page to the relevant `meta.json`.
3. Run `pnpm check:frontmatter && pnpm check:legacy && pnpm build`.

See [Contributing](/contributing) in the docs site.

## Regenerating the tools reference

```bash
pnpm sync:manifest
```

Reads `tools.manifest.json` from a sibling checkout of the platform repo (or `TOOLS_MANIFEST_PATH`), caches it under `data/`, and rewrites `content/docs/platform/tools.mdx`.

## Configuration

| Env var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_DOCS_BASE_URL` | Production URL for LLM prompts and `llms.txt` |
| `NEXT_PUBLIC_GITHUB_REPO_URL` | GitHub blob links for "View on GitHub" |
| `NEXT_PUBLIC_GITHUB_BRANCH` | Branch for source links (default `main`) |
| `TOOLS_MANIFEST_PATH` | Explicit path to the platform's `tools.manifest.json` for `sync:manifest` |

## Related repos

| Repo | Role |
| --- | --- |
| platform monorepo | Engine, MCP server, SDK, platform API (source of truth for these docs) |
| `pumperp-docs` (this repo) | Documentation site |
