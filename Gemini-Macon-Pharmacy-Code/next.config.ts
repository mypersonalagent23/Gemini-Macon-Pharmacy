import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/faqs", destination: "/frequently-asked-questions", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/ada", destination: "/accessibility", permanent: true },
    ];
  },
};

export default nextConfig;
