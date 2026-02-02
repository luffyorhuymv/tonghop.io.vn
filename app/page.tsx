"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import PostCard from "@/components/PostCard";
import { posts, categories, resources } from "@/data";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Featured posts (top 3 by views)
  const featuredPosts = useMemo(() => {
    return [...posts].sort((a, b) => b.views - a.views).slice(0, 3);
  }, []);

  // Latest posts
  const latestPosts = useMemo(() => {
    let filtered = [...posts].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
    if (activeCategory) {
      filtered = filtered.filter((post) => post.category.slug === activeCategory);
    }
    return filtered.slice(0, 6);
  }, [activeCategory]);

  // Trending posts (top 5 by views, excluding featured)
  const trendingPosts = useMemo(() => {
    const featuredIds = new Set(featuredPosts.map((p) => p.id));
    return [...posts]
      .filter((p) => !featuredIds.has(p.id))
      .sort((a, b) => b.views - a.views)
      .slice(0, 5);
  }, [featuredPosts]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 dark:from-primary-900 dark:via-primary-800 dark:to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                Khám phá kiến thức mỗi ngày
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Nền tảng kiến thức{" "}
                <span className="text-primary-200">đa lĩnh vực</span>
              </h1>
              <p className="text-lg lg:text-xl text-primary-100 max-w-xl">
                Tổng hợp tin tức, bài viết chất lượng về Công nghệ, Kinh doanh, Thiết kế và phát triển bản thân.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#latest"
                  className="inline-flex items-center px-6 py-3 bg-white text-primary-700 font-semibold rounded-full hover:bg-primary-50 transition-colors"
                >
                  Khám phá ngay
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/20 transition-colors"
                >
                  Tài nguyên
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" />
                <div className="relative grid grid-cols-2 gap-4">
                  {featuredPosts.slice(0, 4).map((post, index) => (
                    <div
                      key={post.id}
                      className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 ${
                        index === 1 || index === 2 ? "translate-y-8" : ""
                      }`}
                    >
                      <span
                        className="inline-block px-2 py-1 text-xs font-medium rounded mb-2"
                        style={{ backgroundColor: `${post.category.color}40` }}
                      >
                        {post.category.name}
                      </span>
                      <h3 className="font-semibold text-sm line-clamp-2">{post.title}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
              Bài viết nổi bật
            </h2>
            <Link
              href="/category/technology"
              className="hidden sm:inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <PostCard post={featuredPosts[0]} variant="featured" />
            <div className="space-y-6">
              {featuredPosts.slice(1, 3).map((post) => (
                <PostCard key={post.id} post={post} variant="horizontal" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="latest" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Latest Posts */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Bài viết mới nhất
                </h2>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === null
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  Tất cả
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      activeCategory === cat.slug
                        ? "text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                    style={
                      activeCategory === cat.slug
                        ? { backgroundColor: cat.color }
                        : undefined
                    }
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Posts Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                {latestPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/category/technology"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Xem thêm bài viết
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Trending */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center space-x-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Xu hướng
                  </h3>
                </div>
                <div className="space-y-4">
                  {trendingPosts.map((post, index) => (
                    <div key={post.id} className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded text-xs font-bold text-gray-600 dark:text-gray-300">
                        {index + 1}
                      </span>
                      <div>
                        <Link
                          href={`/post/${post.slug}`}
                          className="text-sm font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 line-clamp-2"
                        >
                          {post.title}
                        </Link>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {post.views.toLocaleString()} lượt xem
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                  Danh mục
                </h3>
                <div className="space-y-3">
                  {categories.map((cat) => {
                    const postCount = posts.filter(
                      (p) => p.category.slug === cat.slug
                    ).length;
                    return (
                      <Link
                        key={cat.id}
                        href={`/category/${cat.slug}`}
                        className="flex items-center justify-between group"
                      >
                        <div className="flex items-center space-x-3">
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                            {cat.name}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                          {postCount}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Resources */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                  Tài nguyên mới
                </h3>
                <div className="space-y-4">
                  {resources.slice(0, 4).map((resource) => (
                    <Link
                      key={resource.id}
                      href="/resources"
                      className="block group"
                    >
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 line-clamp-1">
                        {resource.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {resource.type === "ebook"
                          ? "Ebook"
                          : resource.type === "video"
                          ? "Video"
                          : resource.type === "tool"
                          ? "Công cụ"
                          : "Template"}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/resources"
                  className="inline-flex items-center mt-4 text-sm font-medium text-primary-600 hover:text-primary-700"
                >
                  Xem tất cả tài nguyên
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
