import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleView } from "@/components/BlogArticleView";
import { getPublicCatalog } from "@/lib/catalog";

export const revalidate = 60;
export const dynamicParams = true;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalog = await getPublicCatalog();
  const article = catalog.blogs.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found | Ayurco Pharma",
    };
  }

  return {
    title: `${article.title} | Ayurco Pharma Blog`,
    description: article.summary,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const catalog = await getPublicCatalog();
  const article = catalog.blogs.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return <BlogArticleView article={article} allArticles={catalog.blogs} />;
}
