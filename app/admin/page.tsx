'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { BarChart3, Users, FileText, Eye } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const { data: session } = useSession()
  const [stats, setStats] = useState({
    users: 0,
    comments: 0,
    bookmarks: 0,
    views: 0,
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    const res = await fetch('/api/admin/stats')
    if (res.ok) {
      const data = await res.json()
      setStats(data)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="NgườI dùng"
            value={stats.users}
            icon={Users}
            color="blue"
          />
          <StatCard
            title="Bình luận"
            value={stats.comments}
            icon={FileText}
            color="green"
          />
          <StatCard
            title="Bookmarks"
            value={stats.bookmarks}
            icon={BarChart3}
            color="yellow"
          />
          <StatCard
            title="Lượt xem"
            value={stats.views}
            icon={Eye}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Quản lý nhanh
            </h2>
            <div className="space-y-3">
              <Link
                href="/admin/posts"
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <FileText className="w-5 h-5 text-primary-600 mr-3" />
                <span className="text-gray-900 dark:text-white">Quản lý bài viết</span>
              </Link>
              <Link
                href="/admin/users"
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <Users className="w-5 h-5 text-primary-600 mr-3" />
                <span className="text-gray-900 dark:text-white">Quản lý ngườI dùng</span>
              </Link>
              <Link
                href="/admin/comments"
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <FileText className="w-5 h-5 text-primary-600 mr-3" />
                <span className="text-gray-900 dark:text-white">Quản lý bình luận</span>
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Thông tin
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Phiên bản</p>
                <p className="text-gray-900 dark:text-white font-medium">1.0.0</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tổng số bài viết</p>
                <p className="text-gray-900 dark:text-white font-medium">40</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tổng số danh mục</p>
                <p className="text-gray-900 dark:text-white font-medium">6</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon: Icon, color }: {
  title: string
  value: number
  icon: any
  color: string
}) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300',
    green: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300',
    yellow: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300',
    purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300',
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center">
        <div className={`w-12 h-12 rounded-lg ${colors[color]} flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}
