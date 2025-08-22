import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.istockphoto.com', // the external domain you want to allow
        pathname: '/**', // allow all paths under the domain
      },
      // you can add more patterns here if needed
    ],
  },
};

export default nextConfig;
