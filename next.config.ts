import type { NextConfig } from "next";
import { mindmapTransferPath, siteOrigin } from "./lib/site-domain";

const wwwRedirect = {
  permanent: true,
  has: [{ type: "host" as const, value: "www\\.snoxium\\.com" }],
};

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { ...wwwRedirect, source: "/", destination: siteOrigin },
      { ...wwwRedirect, source: "/games/trash-tycoon", destination: `${siteOrigin}/games/cleanup-club` },
      { ...wwwRedirect, source: "/games/stardew", destination: `${siteOrigin}/network` },
      {
        ...wwwRedirect,
        // Keep browser-local maps recoverable and the existing Google property verified.
        source: `/:path((?!(?:${mindmapTransferPath.slice(1)}|googleafba4d2bbadeb46a\\.html)$).+)`,
        destination: `${siteOrigin}/:path`,
      },
    ];
  },
};

export default nextConfig;
