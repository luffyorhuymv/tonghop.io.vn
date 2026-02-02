"use client"

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Heart } from 'lucide-react'
import toast from 'react-hot-toast'

interface LikeButtonProps {
  postId: string
  initialLikes: number
}

export default function LikeButton({ postId, initialLikes }: LikeButtonProps) {
  const { data: session } = useSession()
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(initialLikes)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchLikeStatus()
  }, [postId])

  const fetchLikeStatus = async () => {
    const res = await fetch(`/api/likes?postId=${postId}`)
    if (res.ok) {
      const data = await res.json()
      setLiked(data.liked)
      setCount(data.count)
    }
  }

  const handleLike = async () => {
    if (!session) {
      toast.error('Vui lòng đăng nhập để thích bài viết')
      return
    }

    setLoading(true)
    const res = await fetch('/api/likes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId }),
    })

    if (res.ok) {
      const data = await res.json()
      setLiked(data.liked)
      setCount(data.count)
    }
    setLoading(false)
  }

  return (
    <button
      onClick={handleLike}
      disabled={loading}
      className={`flex items-center space-x-1 transition-colors ${
        liked 
          ? 'text-red-500' 
          : 'text-gray-500 hover:text-red-500'
      }`}
    >
      <Heart 
        className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} 
      />
      <span>{count}</span>
    </button>
  )
}
