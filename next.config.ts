import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // configure an image url for robohash.org
  images: {
    domains: ['robohash.org'],
    
  },
};

export default nextConfig;
