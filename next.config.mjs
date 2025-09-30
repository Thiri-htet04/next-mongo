/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/final-stock',
  experimental: {
    instrumentationHook: true,
  },
  async rewrites() {
    return [
      {
        source: '/app/stock/favicon.ico',
        destination: '/favicon.ico',
      },
    ];
  }
};

export default nextConfig;
