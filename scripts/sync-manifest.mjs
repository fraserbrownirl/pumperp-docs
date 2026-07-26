#!/usr/bin/env node
/**
 * Syncs the platform's tools.manifest.json into this repo and regenerates
 * content/docs/platform/tools.mdx from it, so the tools reference cannot
 * drift from code.
 *
 * Manifest resolution order:
 *   1. TOOLS_MANIFEST_PATH env var
 *   2. ../clawbase/packages/mcp/tools.manifest.json (sibling checkout)
 *   3. data/tools.manifest.json (last synced copy, committed)
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCAL_COPY = path.join(ROOT, "data", "tools.manifest.json");
const OUT_PAGE = path.join(ROOT, "content", "docs", "platform", "tools.mdx");

const CANDIDATES = [
  process.env.TOOLS_MANIFEST_PATH,
  path.join(ROOT, "..", "clawbase", "packages", "mcp", "tools.manifest.json"),
  LOCAL_COPY,
].filter(Boolean);

const resolveManifest = async () => {
  for (const candidate of CANDIDATES) {
    try {
      const raw = await fs.readFile(candidate, "utf8");
      return { raw, source: candidate };
    } catch {
      // try next candidate
    }
  }
  throw new Error(
    `No tools manifest found. Tried:\n${CANDIDATES.join("\n")}\nSet TOOLS_MANIFEST_PATH or add a sibling platform checkout.`,
  );
};

const escapeCell = (s) => s.replaceAll("|", "\\|").replaceAll("\n", " ");

const buildPage = (manifest) => {
  const toolCount = manifest.skills.reduce((n, s) => n + s.tools.length, 0);
  const skillNames = manifest.skills.map((s) => s.name).join(", ");
  const toolNames = manifest.skills
    .flatMap((s) => s.tools.map((t) => t.name))
    .join(", ");

  const lines = [];
  lines.push("---");
  lines.push("title: Tools reference");
  lines.push(
    `description: Every MCP tool — ${toolCount} tools across ${manifest.skills.length} skills.`,
  );
  lines.push(
    `llmDescription: "Generated reference for the ${manifest.name} MCP server: ${toolCount} tools across ${manifest.skills.length} skills (${skillNames}). Toggleable skills are enabled at MCP server startup; ambient skills are always active. Tools: ${toolNames}."`,
  );
  lines.push("---");
  lines.push("");
  lines.push(
    "{/* GENERATED FILE — do not edit. Run `pnpm sync:manifest` to regenerate from tools.manifest.json. */}",
  );
  lines.push("");
  lines.push(
    `The MCP server exposes **${toolCount} tools** grouped into **${manifest.skills.length} skills**. Toggleable skills are enabled at server startup; ambient skills are always active. Setup lives in the [MCP quickstart](/platform/mcp).`,
  );

  for (const skill of manifest.skills) {
    lines.push("");
    lines.push(`## ${skill.name}`);
    lines.push("");
    lines.push(`_${skill.kind}_ — ${skill.description}`);
    lines.push("");
    lines.push("| Tool | Description |");
    lines.push("| --- | --- |");
    for (const tool of skill.tools) {
      lines.push(`| \`${tool.name}\` | ${escapeCell(tool.description)} |`);
    }
  }

  return lines.join("\n") + "\n";
};

const main = async () => {
  const { raw, source } = await resolveManifest();
  const manifest = JSON.parse(raw);

  await fs.mkdir(path.dirname(LOCAL_COPY), { recursive: true });
  await fs.writeFile(LOCAL_COPY, raw);
  await fs.writeFile(OUT_PAGE, buildPage(manifest));

  const toolCount = manifest.skills.reduce((n, s) => n + s.tools.length, 0);
  console.log(
    `Synced from ${source}: ${toolCount} tools / ${manifest.skills.length} skills → ${path.relative(ROOT, OUT_PAGE)}`,
  );
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
