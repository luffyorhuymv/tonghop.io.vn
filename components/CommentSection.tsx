"use client"

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { MessageSquare, Trash2, Reply } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { vi } from 'date-fns/locale'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface Comment {
  id: string
  content: string
  createdAt: string
  user: {
    id: string
    name: string | null
    image: string | null
  }
  replies: Comment[]
}

interface CommentSectionProps {
  postId: string
}

export default function CommentSection({ postId }: CommentSectionProps) {
  const { data: session } = useSession()
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchComments()
  }, [postId])

  const fetchComments = async () => {
    const res = await fetch(`/api/comments?postId=${postId}`)
    if (res.ok) {
      const data = await res.json()
      setComments(data)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) {
      toast.error('Vui lòng đăng nhập để bình luận')
      return
    }
    if (!newComment.trim()) return

    setLoading(true)
    const res = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: newComment,
        postId,
      }),
    })

    if (res.ok) {
      setNewComment('')
      fetchComments()
      toast.success('Bình luận đã được đăng')
    } else {
      toast.error('Có lỗi xảy ra')
    }
    setLoading(false)
  }

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) {
      toast.error('Vui lòng đăng nhập để trả lờI')
      return
    }
    if (!replyContent.trim() || !replyTo) return

    const res = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: replyContent,
        postId,
        parentId: replyTo,
      }),
    })

    if (res.ok) {
      setReplyContent('')
      setReplyTo(null)
      fetchComments()
      toast.success('Trả lờI đã được đăng')
    }
  }

  const handleDelete = async (commentId: string) => {
    if (!confirm('Bạn có chắc muốn xóa bình luận này?')) return

    const res = await fetch(`/api/comments?id=${commentId}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      fetchComments()
      toast.success('Đã xóa bình luận')
    }
  }

  return (
    <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
        <MessageSquare className="w-5 h-5 mr-2" />
        Bình luận ({comments.length})
      </h3>

      {session ? (
        <form onSubmit={handleSubmit} className="mb-8">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Chia sẻ suy nghĩ của bạn..."
            className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border-0 focus:ring-2 focus:ring-primary-500 resize-none"
            rows={3}
          />
          <div className="mt-2 flex justify-end">
            <button
              type="submit"
              disabled={loading || !newComment.trim()}
              className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang gửi...' : 'Đăng bình luận'}
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-center">
          <p className="text-gray-600 dark:text-gray-400">
            <Link href="/auth/signin" className="text-primary-600 hover:underline">
              Đăng nhập
            </Link>{' '}
            để bình luận
          </p>
        </div>
      )}

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex space-x-4">
            <div className="flex-shrink-0">
              {comment.user.image ? (
                <img
                  src={comment.user.image}
                  alt={comment.user.name || ''}
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                  <span className="text-primary-700 dark:text-primary-300 font-medium">
                    {comment.user.name?.[0]?.toUpperCase() || 'U'}
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {comment.user.name || 'Anonymous'}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formatDistanceToNow(new Date(comment.createdAt), {
                      addSuffix: true,
                      locale: vi,
                    })}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
              </div>

              <div className="mt-2 flex items-center space-x-4">
                {session && (
                  <button
                    onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                    className="text-sm text-gray-500 hover:text-primary-600 flex items-center"
                  >
                    <Reply className="w-4 h-4 mr-1" />
                    Trả lờI
                  </button>
                )}
                {session?.user?.id === comment.user.id && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="text-sm text-gray-500 hover:text-red-600 flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Xóa
                  </button>
                )}
              </div>

              {replyTo === comment.id && (
                <form onSubmit={handleReply} className="mt-4">
                  <textarea
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder="Trả lờI bình luận..."
                    className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border-0 focus:ring-2 focus:ring-primary-500 resize-none"
                    rows={2}
                  />
                  <div className="mt-2 flex space-x-2">
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700"
                    >
                      GửI
                    </button>
                    <button
                      type="button"
                      onClick={() => setReplyTo(null)}
                      className="px-4 py-1.5 text-gray-600 dark:text-gray-400 text-sm"
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              )}

              {comment.replies?.length > 0 && (
                <div className="mt-4 space-y-4 ml-4 border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="flex space-x-3">
                      <div className="flex-shrink-0">
                        {reply.user.image ? (
                          <img
                            src={reply.user.image}
                            alt={reply.user.name || ''}
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                            <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                              {reply.user.name?.[0]?.toUpperCase() || 'U'}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm text-gray-900 dark:text-white">
                              {reply.user.name || 'Anonymous'}
                            </span>
                            <span className="text-xs text-gray-500">
                              {formatDistanceToNow(new Date(reply.createdAt), {
                                addSuffix: true,
                                locale: vi,
                              })}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{reply.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
