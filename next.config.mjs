/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removing 'output: export' to enable Vercel deployment
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false // Changed to false for Vercel image optimization
  }
}

export default nextConfig
