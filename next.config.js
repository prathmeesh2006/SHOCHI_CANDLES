/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
    // Local images in /public are always allowed — no need to list them here
  },
  // Suppress experimental viewTransition warning
  experimental: {},
}

module.exports = nextConfig