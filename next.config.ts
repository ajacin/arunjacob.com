import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  // A stray lockfile in the parent directory (`~/dev/package-lock.json`) makes
  // Next infer `~/dev` as the workspace root, so pin Turbopack to this project.
  // `__dirname` is the config's own directory and does not move with the shell's
  // cwd; `process.cwd()` changes if the dev server is launched from elsewhere,
  // which re-triggers the root/cache mismatch below.
  //
  // Do not change this value while a `.next` cache exists. Next 16.2.x's
  // Turbopack respawns PostCSS worker processes without bound when the root and
  // the persistent cache disagree: hundreds of `node` processes and tens of GB
  // of RAM in under a minute. If the root ever has to change, delete `.next`
  // first.
  turbopack: { root: __dirname },
  // Next 16.4 writes an AGENTS.md block on every `next dev` run. Keep the repo
  // clean and free of auto-generated copy.
  agentRules: false,
  pageExtensions: ['mdx', 'ts', 'tsx'],
  experimental: {
    mdxRs: { mdxType: 'gfm' },
  },
  async redirects() {
    return [
      // Order matters: the exact RSS path must win before the wildcard.
      {
        source: '/blog/rss.xml',
        destination: 'https://www.fednews.fyi/rss.xml',
        permanent: true,
      },
      { source: '/blog', destination: '/newsletter', permanent: true },
      { source: '/blog/:path*', destination: '/newsletter', permanent: true },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
