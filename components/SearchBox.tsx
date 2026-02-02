"use client"

import { useState, useEffect, useCallback } from 'react'
import { Search, X, Loader2 } from 'lucide-react'
import { useDebounce } from '@/hooks/useDebounce'
import Link from 'next/link'
import { Post } from '@/types'

export default function SearchBox() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  
  const debouncedQuery = useDebounce(query, 300)

  const search = useCallback(async () => {
    if (!debouncedQuery.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    const res = await fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`)
    if (res.ok) {
      const data = await res.json()
      setResults(data.results)
    }
    setLoading(false)
  }, [debouncedQuery])

  useEffect(() => {
    search()
  }, [search])

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowResults(true)
          }}
          onFocus={() => setShowResults(true)}
          placeholder="Tìm kiếm bài viết..."
          className="w-full pl-10 pr-10 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border-0 focus:ring-2 focus:ring-primary-500"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setResults([])
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showResults && (query || results.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto z-50">
          {loading ? (
            <div className="p-4 text-center text-gray-500">
              <Loader2 className="w-5 h-5 animate-spin mx-auto" />
            </div>
          ) : results.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100 dark:border-gray-700">
                {results.length} kết quả cho "{query}"
              </div>
              {results.map((post) => (
                <Link
                  key={post.id}
                  href={`/post/${post.slug}/`}
                  onClick={() => setShowResults(false)}
                  className="flex items-center px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {post.title}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {post.category.name} • {post.excerpt.slice(0, 60)}...
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : query ? (
            <div className="p-4 text-center text-gray-500">
              Không tìm thấy kết quả
            </div>
          ) : null}
        </div>
      )}

      {showResults && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowResults(false)}
        />
      )}
    </div>
  )
}
