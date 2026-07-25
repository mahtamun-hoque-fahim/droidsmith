import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Prevent Turbopack from statically bundling better-auth's kysely adapter
  // (a transitive dep that imports kysely internals not available at build time).
  // These are server-only packages resolved at runtime from node_modules.
  serverExternalPackages: [
    'better-auth',
    '@better-auth/kysely-adapter',
    'kysely',
  ],

  images: {
    remotePatterns: [],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy',         value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options',          value: 'DENY' },
          { key: 'Permissions-Policy',       value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig
