import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Match the 48, 80 and 96px portraits and logos on high-density displays.
  images: {
    imageSizes: [32, 48, 64, 80, 96, 128, 144, 160, 192, 256, 384],
  },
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
