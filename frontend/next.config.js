/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/tinytroupe/:path*',
        destination: 'http://localhost:8000/:path*', // Proxy to TinyTroupe backend
      },
    ];
  },
};

module.exports = nextConfig;
