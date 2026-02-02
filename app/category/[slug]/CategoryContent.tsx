"use client";

import { useState, useMemo } from "react";
import { Filter, SortDesc, Grid, List } from "lucide-react";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import { Category, Post, SortOption } from "@/types";

interface CategoryContentProps {
  category: Category;
  posts: Post[];
}

const POSTS_PER_PAGE = 9;

export default function CategoryContent({ category, posts }: CategoryContentProps) {
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const sortedPosts = useMemo(() => {
    const sorted = [...posts];
    switch (sortBy) {
      case "newest":
        return sorted.sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      case "oldest":
        return sorted.sort(
          (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
        );
      case "popular":
        return sorted.sort((a, b) => b.likes - a.likes);
      case "most-viewed":
        return sorted.sort((a, b) => b.views - a.views);
      default:
        return sorted;
    }
  }, [posts, sortBy]);

  const totalPages = Math.ceil(sortedPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = sortedPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "newest", label: "Mới nhất" },
    { value: "oldest", label: "Cũ nhất" },
    { value: "popular", label: "Phổ biến nhất" },
    { value: "most-viewed", label: "Xem nhiều nhất" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Category Header */}
      <section
        className="py-16"
        style={{
          background: `linear-gradient(135deg, ${category.color}20 0%, ${category.color}05 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 mb-4">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
              Danh mục
            </span>
          </div>
          <h1
            className="text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: category.color }}
          >
            {category.name}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            {category.description}
          </p>
          <div className="mt-6 flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
            <span>{posts.length} bài viết</span>
            <span>•</span>
            <span>Cập nhật thường xuyên</span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Sort */}
            <div className="flex items-center space-x-2">
              <SortDesc className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400 hidden sm:inline">
                Sắp xếp:
              </span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setCurrentPage(1);
                }}
                className="bg-gray-100 dark:bg-gray-800 border-none rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-primary-500"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Results count & View Mode */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Hiển thị {paginatedPosts.length} / {posts.length} bài viết
              </span>
              <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "grid"
                      ? "bg-white dark:bg-gray-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  aria-label="Grid view"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "list"
                      ? "bg-white dark:bg-gray-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid/List */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {paginatedPosts.length > 0 ? (
            <>
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1 max-w-3xl"
                }`}
              >
                {paginatedPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    variant={viewMode === "list" ? "horizontal" : "default"}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                <Filter className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Không tìm thấy bài viết
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Danh mục này chưa có bài viết nào.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
