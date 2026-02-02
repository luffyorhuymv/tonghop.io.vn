"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Eye, Heart } from "lucide-react";
import { Post } from "@/types";
import { formatDate, formatNumber } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  variant?: "default" | "featured" | "compact" | "horizontal";
}

export default function PostCard({ post, variant = "default" }: PostCardProps) {
  if (variant === "featured") {
    return (
      <article className="group relative h-[400px] rounded-2xl overflow-hidden">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span
            className="inline-block px-3 py-1 text-xs font-medium rounded-full mb-3"
            style={{ backgroundColor: post.category.color, color: "#fff" }}
          >
            {post.category.name}
          </span>
          <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-200 transition-colors">
            <Link href={`/post/${post.slug}`}>{post.title}</Link>
          </h2>
          <p className="text-gray-200 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-300">
            <span>{post.author.name}</span>
            <span>•</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {post.readingTime} phút
            </span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group flex space-x-4">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span
            className="inline-block px-2 py-0.5 text-xs font-medium rounded mb-1"
            style={{ backgroundColor: `${post.category.color}20`, color: post.category.color }}
          >
            {post.category.name}
          </span>
          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            <Link href={`/post/${post.slug}`}>{post.title}</Link>
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatDate(post.publishedAt)}
          </span>
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group flex flex-col sm:flex-row gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow">
        <div className="relative w-full sm:w-48 h-48 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <span
              className="inline-block px-2 py-0.5 text-xs font-medium rounded"
              style={{ backgroundColor: `${post.category.color}20`, color: post.category.color }}
            >
              {post.category.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatDate(post.publishedAt)}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
            <Link href={`/post/${post.slug}`}>{post.title}</Link>
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
            {post.excerpt}
          </p>
          <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {post.readingTime} phút
            </span>
            <span className="flex items-center">
              <Eye className="w-3 h-3 mr-1" />
              {formatNumber(post.views)}
            </span>
            <span className="flex items-center">
              <Heart className="w-3 h-3 mr-1" />
              {formatNumber(post.likes)}
            </span>
          </div>
        </div>
      </article>
    );
  }

  // Default variant
  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span
          className="absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded-full"
          style={{ backgroundColor: post.category.color, color: "#fff" }}
        >
          {post.category.name}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
          <Link href={`/post/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-2">
            <span>{post.author.name}</span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {post.readingTime} phút
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="flex items-center">
              <Eye className="w-3 h-3 mr-1" />
              {formatNumber(post.views)}
            </span>
            <span className="flex items-center">
              <Heart className="w-3 h-3 mr-1" />
              {formatNumber(post.likes)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
