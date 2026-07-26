#!/usr/bin/env node
/**
 * Fails when content pages use vocabulary from the pre-rebuild docs
 * (the old fee-split model, old contracts, old stack). Keeps "no
 * old-product hangover" an enforced invariant instead of a one-time review.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "content", "docs");

// [regex, explanation]
const BANNED = [
  [/fission/i, "the Fission fork lineage is not part of the current product"],
  [/\btithe\b/i, "the fixed PUM tithe no longer exists"],
  [/\bPUM\b/, "the PUM flagship token is not part of the launch engine"],
  [/four-way split/i, "the four-way fee split was replaced by charter-defined buyback/reserve/desk splits"],
  [/70\/30/, "the fixed 70/30 split belonged to the old model"],
  [/ProtocolRegistry/, "the on-chain registry contract belonged to the old stack"],
  [/perpetual-backed/i, "old positioning; the product is a charter-bound launch engine"],
  [/protocol wallet/i, "the single protocol wallet was replaced by per-agent wallets"],
  [/\bExpress\b/, "the backend is no longer Express workers"],
  [/\bVite\b/, "the frontend is no longer Vite vanilla JS"],
  [/Jupiter Perps/i, "Solana venue from the old comparison; the venue is Avantis on Base"],
  [/pump\.fun fees/i, "fee source is Clanker v4 on Base, not Pump.fun"],
  [/75\s?[x×]/i, "the 75x leverage ceiling belonged to the old desk; the platform max is 10x"],
];

const walk = async (dir) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const out = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (e.isFile() && /\.mdx?$/.test(e.name)) out.push(full);
  }
  return out;
};

const main = async () => {
  const files = await walk(ROOT);
  const errors = [];
  for (const file of files) {
    const raw = await fs.readFile(file, "utf8");
    const lines = raw.split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const [re, why] of BANNED) {
        if (re.test(line)) {
          errors.push(`${file}:${i + 1}: matches ${re} — ${why}`);
        }
      }
    });
  }
  if (errors.length > 0) {
    console.error("Legacy vocabulary found:\n");
    for (const e of errors) console.error(e);
    process.exit(1);
  }
  console.log(`OK - ${files.length} pages free of legacy terms`);
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
