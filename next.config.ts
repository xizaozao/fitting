import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 's3.siliconflow.cn' },
      { protocol: 'https', hostname: 'ark-project.tos-cn-beijing.volces.com' },
      { protocol: 'https', hostname: 'ark-content-generation-v2-cn-beijing.tos-cn-beijing.volces.com' },
      { protocol: 'https', hostname: '*.volces.com' },
    ],
  },
}

export default nextConfig
