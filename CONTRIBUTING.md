# Contributing to pumperp Docs

Edit `content/docs/**/*.mdx` and open PRs against this repo.

## Workflow

1. Fork / branch
2. Edit MDX with valid frontmatter
3. Update `meta.json` sidebar entries
4. `pnpm check:frontmatter && pnpm check:legacy && pnpm build`
5. Open PR

## Frontmatter

```yaml
---
title: Page Title
description: "One line for humans"
llmDescription: "Dense summary for /llms.txt — mechanisms, invariants, names."
---
```

## Generated pages

`content/docs/platform/tools.mdx` is generated from the platform's `tools.manifest.json` by `pnpm sync:manifest`. Fix the manifest in the platform repo, then re-run the sync — never edit the page directly.

## Product source of truth

Implementation lives in the platform monorepo — its `STRATEGY.md`, `docs/ARCHITECTURE.md`, `docs/CHARTER-DESIGN.md`, and `packages/mcp/tools.manifest.json` are the source of truth. When code changes, update docs in the same release cycle.

Do not document legacy assumptions from the pre-rebuild product (old fee-split model, on-chain registry, in-memory engine state, 75x leverage, Express/Vite stack). `pnpm check:legacy` fails the build if legacy vocabulary appears; the ban list is in `scripts/check-legacy-terms.mjs`.
