import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// Old docs URLs (pre-rebuild) → nearest new page. LLMs and search engines
// still cite these paths, including the raw-markdown .md variants.
const LEGACY_REDIRECTS: Array<[from: string, to: string]> = [
  ["/overview/flywheel", "/how-it-works"],
  ["/overview/architecture", "/how-it-works"],
  ["/overview/tokenomics", "/how-it-works/treasury-loop"],
  ["/engine/workers", "/how-it-works/treasury-loop"],
  ["/engine/agents-and-signals", "/engine/desk"],
  ["/engine/risk", "/operations/security"],
  ["/how-it-works/fee-routing", "/how-it-works/treasury-loop"],
  ["/integrations/avantis", "/engine/desk"],
  ["/integrations/clanker", "/how-it-works/launch"],
  ["/api/reference", "/platform/api"],
];

const config: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["twoslash", "typescript"],
  async redirects() {
    return LEGACY_REDIRECTS.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `${from}.md`, destination: `${to}.md`, permanent: true },
    ]);
  },
};

export default withMDX(config);
