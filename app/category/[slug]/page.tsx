import { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, posts } from "@/data";
import CategoryContent from "./CategoryContent";

interface CategoryPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = categories.find((c) => c.slug === params.slug);
  
  if (!category) {
    return {
      title: "Không tìm thấy danh mục",
    };
  }

  return {
    title: `${category.name} - Bài viết về ${category.name}`,
    description: category.description,
    keywords: [category.name, category.slug, "blog", "articles"],
    openGraph: {
      title: `${category.name} | MultiHub`,
      description: category.description,
      type: "website",
    },
  };
}

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const categoryPosts = posts.filter((p) => p.category.slug === params.slug);

  return <CategoryContent category={category} posts={categoryPosts} />;
}
