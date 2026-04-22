import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['@vercel/analytics'],
  },
}

export default nextConfig
