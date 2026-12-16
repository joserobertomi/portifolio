import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The contact page was folded into the bio and footer links.
  async redirects() {
    return [{ source: "/contato", destination: "/", permanent: true }];
  },
};

export default nextConfig;
