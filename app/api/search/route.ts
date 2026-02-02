import { NextRequest, NextResponse } from 'next/server'
import { posts } from '@/data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.toLowerCase() || ''
  const category = searchParams.get('category')
  const tag = searchParams.get('tag')
  const author = searchParams.get('author')

  let results = posts.filter(post => {
    const matchesQuery = !query || 
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.tags.some(t => t.toLowerCase().includes(query))

    const matchesCategory = !category || post.category.slug === category
    const matchesTag = !tag || post.tags.includes(tag)
    const matchesAuthor = !author || post.author.name.toLowerCase().includes(author.toLowerCase())

    return matchesQuery && matchesCategory && matchesTag && matchesAuthor
  })

  return NextResponse.json({
    results,
    total: results.length,
    query,
  })
}
