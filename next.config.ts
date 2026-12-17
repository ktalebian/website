import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Keep the old Resume Builder link working for saved or shared URLs.
    return [
      {
        source: "/public/resume.pdf",
        destination: "/resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
