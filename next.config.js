/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ignore ESLint during builds
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Disable image optimization for compatibility
  images: {
    unoptimized: true,
  },
  
  // Compression
  compress: true,
  
  // Enable static optimization
  trailingSlash: false,
};

module.exports = nextConfig;

