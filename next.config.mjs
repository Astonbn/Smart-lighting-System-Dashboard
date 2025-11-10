/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/toggleLight',
        destination: 'http://localhost:4000/toggle',
      },
    ]
  },
}

export default nextConfig
