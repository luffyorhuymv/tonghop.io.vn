"use client"

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Bookmark } from 'lucide-react'
import toast from 'react-hot-toast'

interface BookmarkButtonProps {
  postId: string
}

export default function BookmarkButton({ postId }: BookmarkButtonProps) {
  const { data: session } = useSession()
  const [bookmarked, setBookmarked] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (session) {
      fetchBookmarkStatus()
    }
  }, [postId, session])

  const fetchBookmarkStatus = async () => {
    const res = await fetch(`/api/bookmarks?postId=${postId}`)
    if (res.ok) {
      const data = await res.json()
      setBookmarked(data.bookmarked)
    }
  }

  const handleBookmark = async () => {
    if (!session) {
      toast.error('Vui lòng đăng nhập để lưu bài viết')
      return
    }

    setLoading(true)
    const res = await fetch('/api/bookmarks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId }),
    })

    if (res.ok) {
      const data = await res.json()
      setBookmarked(data.bookmarked)
      toast.success(data.bookmarked ? 'Đã lưu bài viết' : 'Đã bỏ lưu bài viết')
    }
    setLoading(false)
  }

  return (
    <button
      onClick={handleBookmark}
      disabled={loading}
      className={`p-2 rounded-lg transition-colors ${
        bookmarked 
          ? 'text-primary-600 bg-primary-100 dark:bg-primary-900' 
          : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
      title={bookmarked ? 'Bỏ lưu' : 'Lưu bài viết'}
    >
      <Bookmark 
        className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} 
      />
    </button>
  )
}
