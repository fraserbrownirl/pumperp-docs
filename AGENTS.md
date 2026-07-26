# AGENTS.md

Fast briefing for AI agents editing **pumperp-docs**. Full detail lives in `content/docs/`.

## What pumperp is

A **launch engine for charter-bound agent tokens on Base**. Every token launched through it (Clanker v4) gets its own agent with a fee-funded treasury: LP fees → deterministic engine → buybacks, burns, and an optional risk-clamped Avantis perps desk whose profits buy back and burn the token. Creator intent is compiled into a **charter** (clamped engine config + persona + public mandate); amendments are public, versioned, and delayed.

## Key invariants

- **Chain:** Base mainnet (Base Sepolia for testing)
- **Launch:** Clanker v4 factory, instant Uniswap v4 liquidity, flat ETH platform fee for charter launches
- **Engine:** One shared deterministic engine moves all money; the LLM owns voice and proposals only (propose/validate)
- **Fee split:** Charter-defined bps — buyback / reserve / desk, sum 10000; default 8000/2000/0
- **Perps:** Avantis, USDC collateral, ETH/BTC/SOL, **hard 10x platform clamp**, fail-closed signal gate, persistent circuit breaker with ledgered re-arm
- **Inference:** Tier 1 genesis brain (flat launch fee, centralized); tier 2 per-agent DIEM endowment staked with Venice — agents earn their own mind
- **Persistence:** SQLite everywhere — encrypted wallets, treasuries, append-only ledger, desk halt state. **No in-memory accounting.**
- **Packages:** publish under the `@clawbase` scope with `CLAWBASE_*` env vars — use those identifiers verbatim in snippets
- **Legacy — never document as live:** the old single-flagship-token model, fixed fee tithes, four-way splits, on-chain registry contract, in-memory engine state, 75x leverage, Express/Vite stack. `pnpm check:legacy` enforces this.

## This repo

Next.js + Fumadocs. Content in `content/docs/`. LLM features: action bar, section menus, `/llms.txt`, `/llms-full.txt`, raw `.md` routes.

- `content/docs/platform/tools.mdx` is **generated** — run `pnpm sync:manifest` (reads the platform repo's `tools.manifest.json`; set `TOOLS_MANIFEST_PATH` if not a sibling checkout). Never hand-edit it.
- When editing: valid frontmatter (`title`, `description`, `llmDescription`), then `pnpm check:frontmatter && pnpm check:legacy && pnpm build`.

Env: `NEXT_PUBLIC_DOCS_BASE_URL=https://docs.pumperp.com`

Product source of truth: the platform monorepo's `STRATEGY.md`, `docs/ARCHITECTURE.md`, `docs/CHARTER-DESIGN.md`, and `packages/mcp/tools.manifest.json`.
