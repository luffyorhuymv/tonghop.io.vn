"use client";

import { useState, useMemo } from "react";
import { Search, Filter, BookOpen, Video, Wrench, Layout, FileText, Download } from "lucide-react";
import ResourceCard from "@/components/ResourceCard";
import Pagination from "@/components/Pagination";
import { resources } from "@/data";
import { Resource } from "@/types";

const RESOURCES_PER_PAGE = 8;

const typeFilters = [
  { value: "all", label: "Tất cả", icon: Filter },
  { value: "ebook", label: "Ebook", icon: BookOpen },
  { value: "video", label: "Video", icon: Video },
  { value: "tool", label: "Công cụ", icon: Wrench },
  { value: "template", label: "Template", icon: Layout },
  { value: "article", label: "Bài viết", icon: FileText },
];

export default function ResourcesContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredResources = useMemo(() => {
    let filtered = [...resources];

    // Filter by type
    if (selectedType !== "all") {
      filtered = filtered.filter((r) => r.type === selectedType);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.author.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedType, searchQuery]);

  const totalPages = Math.ceil(filteredResources.length / RESOURCES_PER_PAGE);
  const paginatedResources = filteredResources.slice(
    (currentPage - 1) * RESOURCES_PER_PAGE,
    currentPage * RESOURCES_PER_PAGE
  );

  // Stats
  const stats = useMemo(() => {
    return {
      total: resources.length,
      ebooks: resources.filter((r) => r.type === "ebook").length,
      videos: resources.filter((r) => r.type === "video").length,
      tools: resources.filter((r) => r.type === "tool").length,
      templates: resources.filter((r) => r.type === "template").length,
      downloads: resources.reduce((acc, r) => acc + (r.downloads || 0), 0),
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-900 dark:to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Tài nguyên</h1>
            <p className="text-lg text-primary-100 mb-8">
              Kho tài nguyên phong phú giúp bạn học tập và làm việc hiệu quả hơn
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <input
                type="text"
                placeholder="Tìm kiếm tài nguyên..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-12 pr-4 py-4 rounded-full bg-white/10 backdrop-blur-sm text-white placeholder-white/70 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-bold text-primary-600">{stats.total}+</p>
              <p className="text-sm text-gray-500">Tài nguyên</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-bold text-green-600">{stats.ebooks}</p>
              <p className="text-sm text-gray-500">Ebook</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-bold text-red-600">{stats.videos}</p>
              <p className="text-sm text-gray-500">Video</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-bold text-purple-600">{stats.tools}</p>
              <p className="text-sm text-gray-500">Công cụ</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm hidden md:block">
              <p className="text-2xl font-bold text-amber-600">{stats.downloads.toLocaleString()}</p>
              <p className="text-sm text-gray-500">Lượt tải</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {typeFilters.map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.value}
                  onClick={() => {
                    setSelectedType(filter.value);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedType === filter.value
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Hiển thị {paginatedResources.length} / {filteredResources.length} tài nguyên
            </p>
          </div>

          {paginatedResources.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {paginatedResources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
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
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Không tìm thấy tài nguyên
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
