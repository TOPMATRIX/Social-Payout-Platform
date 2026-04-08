/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
  },
  env: {
    STELLAR_NETWORK: process.env.STELLAR_NETWORK || 'testnet',
  },
}

module.exports = nextConfig
