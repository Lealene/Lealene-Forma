import type { NextConfig } from "next";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_URL ||
  "http://localhost:1337";

const getHostname = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "localhost";
  }
};

const strapiHostname = getHostname(STRAPI_URL);

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },

  images: {
    remotePatterns: [
      // Primary Strapi (dynamic but stable hostname)
      {
        protocol: "http",
        hostname: strapiHostname,
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: strapiHostname,
        pathname: "/uploads/**",
      },

      // Local dev fallback (non-docker)
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },

      // Docker internal (only if needed)
      {
        protocol: "http",
        hostname: "host.docker.internal",
        port: "1337",
        pathname: "/uploads/**",
      },

      // External image sources
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "tse4.mm.bing.net",
      },
    ],

    // ⚠️ keep false unless debugging
    dangerouslyAllowLocalIP: false,
  },
};

export default nextConfig;