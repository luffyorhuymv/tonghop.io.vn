"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Eye, Heart, Share2, Bookmark, Facebook, Twitter, Linkedin } from "lucide-react";
import PostCard from "@/components/PostCard";
import { Post } from "@/types";
import { formatDate, formatNumber } from "@/lib/utils";

interface PostContentProps {
  post: Post;
  relatedPosts: Post[];
}

export default function PostContent({ post, relatedPosts }: PostContentProps) {
  return (
    <article className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Breadcrumb & Back */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Trang chủ
            </Link>
            <span className="text-gray-400">/</span>
            <Link
              href={`/category/${post.category.slug}`}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {post.category.name}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 dark:text-gray-100 truncate max-w-xs">
              {post.title}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 lg:h-96">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <span
            className="inline-block px-3 py-1 text-xs font-medium rounded-full mb-4"
            style={{ backgroundColor: post.category.color, color: "#fff" }}
          >
            {post.category.name}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white dark:bg-gray-800 rounded-t-2xl shadow-sm">
          {/* Author & Meta */}
          <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-gray-700">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary-100 dark:ring-primary-900">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {post.author.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {post.author.role}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <span>{formatDate(post.publishedAt)}</span>
                <span>•</span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {post.readingTime} phút đọc
                </span>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="p-6 sm:p-8">
            {/* Excerpt */}
            <p className="text-lg text-gray-600 dark:text-gray-300 italic mb-8 pb-8 border-b border-gray-100 dark:border-gray-700">
              {post.excerpt}
            </p>

            {/* Main Content */}
            <div
              className="prose dark:prose-invert prose-lg max-w-none
                prose-headings:text-gray-900 dark:prose-headings:text-white
                prose-p:text-gray-700 dark:prose-p:text-gray-300
                prose-a:text-primary-600 dark:prose-a:text-primary-400
                prose-strong:text-gray-900 dark:prose-strong:text-white
                prose-blockquote:border-l-primary-500 prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-gray-900 prose-blockquote:p-4 prose-blockquote:rounded-r-lg
                prose-code:text-primary-600 dark:prose-code:text-primary-400 prose-code:bg-gray-100 dark:prose-code:bg-gray-900 prose-code:px-1 prose-code:rounded
                prose-pre:bg-gray-900 prose-pre:text-gray-100
                prose-img:rounded-xl prose-img:shadow-lg
                prose-hr:border-gray-200 dark:prose-hr:border-gray-700"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br/>").replace(/## (.*)/g, "<h2>$1</h2>").replace(/### (.*)/g, "<h3>$1</h3>").replace(/- \*\*(.*?)\*\*: (.*)/g, "<li><strong>$1:</strong> $2</li>").replace(/- (.*)/g, "<li>$1</li>").replace(/>(.*)</g, "<blockquote>$1</blockquote>").replace(/\*\*(.*)\*\*/g, "<strong>$1</strong>").replace(/---/g, "<hr/>") }}
            />

            {/* Tags */}
            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-6">
                <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
                  <Heart className="w-5 h-5" />
                  <span>{formatNumber(post.likes)}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-primary-500 transition-colors">
                  <Eye className="w-5 h-5" />
                  <span>{formatNumber(post.views)}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-primary-500 transition-colors">
                  <Bookmark className="w-5 h-5" />
                  <span className="hidden sm:inline">Lưu</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500 mr-2">Chia sẻ:</span>
                <button className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Author Bio */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-primary-100 dark:ring-primary-900">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {post.author.name}
              </h3>
              <p className="text-primary-600 dark:text-primary-400 text-sm mb-2">
                {post.author.role}
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Tác giả chuyên viết về {post.category.name.toLowerCase()} với nhiều năm kinh nghiệm trong ngành.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Bài viết liên quan
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        </div>
      )}

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 p-3 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-colors z-50"
        aria-label="Back to top"
      >
        <ArrowLeft className="w-5 h-5 rotate-90" />
      </button>
    </article>
  );
}
