import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MultiHub - Nền tảng kiến thức đa lĩnh vực',
    short_name: 'MultiHub',
    description: 'Tổng hợp tin tức, bài viết chất lượng về Công nghệ, Kinh doanh, Thiết kế và phát triển bản thân.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#3b82f6',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
