/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: false, // disable Turbopack to avoid sourcemap errors on Windows
  },
};

export default nextConfig;
