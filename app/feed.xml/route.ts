import { Feed } from 'feed'
import { posts } from '@/data'

export async function GET() {
  const siteURL = process.env.SITE_URL || 'https://multihub.vn'

  const feed = new Feed({
    title: 'MultiHub',
    description: 'Nền tảng kiến thức đa lĩnh vực',
    id: siteURL,
    link: siteURL,
    language: 'vi',
    image: `${siteURL}/logo.png`,
    favicon: `${siteURL}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, MultiHub`,
    generator: 'Feed for Node.js',
    feedLinks: {
      rss2: `${siteURL}/feed.xml`,
      json: `${siteURL}/feed.json`,
      atom: `${siteURL}/atom.xml`,
    },
  })

  posts.forEach((post) => {
    feed.addItem({
      title: post.title,
      id: `${siteURL}/post/${post.slug}/`,
      link: `${siteURL}/post/${post.slug}/`,
      description: post.excerpt,
      content: post.content,
      author: [
        {
          name: post.author.name,
        },
      ],
      date: new Date(post.publishedAt),
      category: [{ name: post.category.name }],
    })
  })

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}
