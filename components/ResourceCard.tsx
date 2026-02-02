"use client";

import Link from "next/link";
import Image from "next/image";
import { Download, ExternalLink, FileText, Video, Wrench, BookOpen, Layout } from "lucide-react";
import { Resource } from "@/types";
import { formatNumber } from "@/lib/utils";

interface ResourceCardProps {
  resource: Resource;
}

const typeIcons = {
  article: FileText,
  video: Video,
  tool: Wrench,
  ebook: BookOpen,
  template: Layout,
};

const typeLabels = {
  article: "Bài viết",
  video: "Video",
  tool: "Công cụ",
  ebook: "Ebook",
  template: "Template",
};

const typeColors = {
  article: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  video: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  tool: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  ebook: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  template: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};

export default function ResourceCard({ resource }: ResourceCardProps) {
  const Icon = typeIcons[resource.type];

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="relative h-40 overflow-hidden">
        <Image
          src={resource.thumbnail}
          alt={resource.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${typeColors[resource.type]}`}>
            <Icon className="w-3 h-3 mr-1" />
            {typeLabels[resource.type]}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
          <Link href={resource.url} target="_blank" rel="noopener noreferrer">
            {resource.title}
          </Link>
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {resource.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {resource.author}
          </span>
          <div className="flex items-center space-x-3">
            {resource.downloads !== undefined && resource.downloads > 0 && (
              <span className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                <Download className="w-3 h-3 mr-1" />
                {formatNumber(resource.downloads)}
              </span>
            )}
            <Link
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
