"use client"

import { useState } from 'react'
import { Mail, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setLoading(true)
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    if (res.ok) {
      setEmail('')
      toast.success('Đăng ký nhận tin thành công!')
    } else {
      const data = await res.json()
      toast.error(data.error || 'Có lỗI xảy ra')
    }
    setLoading(false)
  }

  return (
    <div className="bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-900 rounded-2xl p-8 text-white">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
          <Mail className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold">Đăng ký nhận tin</h3>
      </div>
      
      <p className="text-primary-100 mb-6">
        Nhận những bài viết và tài nguyên mới nhất qua email. Không spam, hủy đăng ký bất cứ lúc nào.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email của bạn"
          className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 disabled:opacity-50 flex items-center justify-center"
        >
          {loading ? 'Đang gửi...' : (
            <>
              Đăng ký
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </button>
      </form>
    </div>
  )
}
