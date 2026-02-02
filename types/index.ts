export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  author: Author;
  publishedAt: string;
  readingTime: number;
  imageUrl: string;
  tags: string[];
  views: number;
  likes: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "article" | "video" | "tool" | "ebook" | "template";
  url: string;
  thumbnail: string;
  author: string;
  date: string;
  downloads?: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: "online" | "offline" | "hybrid";
  thumbnail: string;
  attendees: number;
  maxAttendees?: number;
  speakers: Speaker[];
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export type SortOption = "newest" | "oldest" | "popular" | "most-viewed";
