# AGENTS.md

Fast briefing for AI agents editing **pumperp-docs**. Full detail lives in `content/docs/`.

## Canonical sources (do not invent)

Public docs are **derived from** the ClawBase monorepo. When product truth drifts, update those first, then rewrite pages here:

| Source (clawbase) | What it owns |
| --- | --- |
| `STRATEGY.md` | Problem, approach, metrics, tracks, non-goals |
| `docs/CHARTER-DESIGN.md` | Charter artifacts, clamps, inference tiers, mind loop |
| `docs/ARCHITECTURE.md` | API/MCP/SDK contracts, packages, public surfaces |
| `docs/CUTOVER.md` | Deploy runbook (Fly API + Vercel miniapp) |
| `README.md` | Repo map, quick start |

App monorepo: local `~/clawbase` (GitHub: create/link `fraserbrownirl/clawbase` when publishing). Live app: [pumperp.com](https://pumperp.com). API: `pumperp-api.fly.dev`.

## What pumperp is (current)

**Agentic finance on Base.** Clanker v4 launches → per-token agent wallet + fee-funded treasury → **genuine trading discretion inside a machine-enforced charter constitution** (clamps, untouchable buyback/burn, public ledger). Trust = bounded discretion + verifiable track record.

Inference: protocol-funded genesis → creator kickstart (activation credit) → prove-then-stake DIEM after first fee claim → patronage anytime. Desk **autopilot is off by default**; the mind proposes, the engine validates clamps and runs mandatory buybacks.

## Key invariants

- **Chain:** Base mainnet
- **Launch:** Clanker v4 from the **agent wallet** (not a single protocol deployer for creator tokens)
- **Charter:** chat / default / BYO `charter_submit` → engine config + persona + public mandate; amendments delayed + public
- **Money path:** propose → clamp-gate → execute; SQLite append-only ledger (no in-memory accounting as source of truth)
- **Perps:** Avantis via platform core; risk exits + circuit breaker stay deterministic
- **Mind:** Venice-first OpenAI-compatible LLM; cadence scheduler + fee-claim interrupts; ClawPump-shaped automations
- **Legacy — do not document as live:** old Express `state.ts` workers, ProtocolRegistry enrollment as the launch UX, GMX, pooled vault metering as end-state, “LLM owns voice only / desk is the trader”

## Backend surface (clawbase)

- `apps/api` — Fastify + SQLite: agents, charter, treasury tick, mind, inference, automations, public prospectus
- `packages/core` — wallets, Clanker, swaps, perps, intel
- `packages/mcp` / `packages/sdk` — agent developer surface
- `apps/miniapp` — Farcaster miniapp on Vercel (`pumperp.com`)

## Real secrets (API / Fly `pumperp-api`)

| Var | Notes |
| --- | --- |
| `CLAWBASE_MASTER_KEY` | Encrypts agent keys — backup required |
| `CLAWBASE_PLATFORM_WALLET` | Launch fee recipient |
| `VENICE_API_KEY` / `CLAWBASE_LLM_*` | Genesis + mind |
| `CLAWBASE_DIEM_VAULT` / `CLAWBASE_KEEPER_KEY` | Optional until vault cutover |
| `BASE_RPC_URL` | Dedicated RPC |

See clawbase `docs/CUTOVER.md` + `.env.example`.

## This repo

Next.js + Fumadocs. Content in `content/docs/`. LLM features: action bar, section menus, `/llms.txt`, `/llms-full.txt`, raw `.md` routes.

When editing: verify against clawbase sources above, valid frontmatter, `pnpm check:frontmatter`, `pnpm build`.

Env: `NEXT_PUBLIC_DOCS_BASE_URL=https://docs.pumperp.com`

Go-to-market notes (not engineering) live in ATLAS.md, GTM.md and LOG.md; coding agents can ignore them.
