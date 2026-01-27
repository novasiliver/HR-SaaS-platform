/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow external images to be proxied
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'factorialhr.com',
      },
      {
        protocol: 'https',
        hostname: '**.factorialhr.com',
      },
    ],
  },
};

module.exports = nextConfig;

