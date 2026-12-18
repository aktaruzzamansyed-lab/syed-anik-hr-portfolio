/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The portfolio is a single static page in public/home.html, served at the root.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/home.html' }]
    };
  }
};

module.exports = nextConfig;
