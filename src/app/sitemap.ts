import type { MetadataRoute } from "next";
import { getPublicCatalog } from "@/lib/catalog";
import {
  SITE_URL,
  getCategoryCanonicalPath,
  getProductCanonicalPath,
} from "@/lib/seo";

export const revalidate = 60;

function parseLastModified(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getPublicCatalog();
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/products/`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/contract-manufacturing/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about/`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog/`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = catalog.categories
    .filter((cat) => cat.indexable !== false)
    .map((cat) => {
      const lastMod = parseLastModified(cat.updatedAt);
      return {
        url: `${SITE_URL}${getCategoryCanonicalPath(cat)}`,
        ...(lastMod ? { lastModified: lastMod } : {}),
        changeFrequency: "weekly",
        priority: 0.85,
      };
    });

  const productPages: MetadataRoute.Sitemap = catalog.products
    .filter(
      (product) =>
        (product.status ?? "published") === "published" &&
        product.indexable !== false
    )
    .map((product) => {
      const lastMod = parseLastModified(product.updatedAt);
      return {
        url: `${SITE_URL}${getProductCanonicalPath(product)}`,
        ...(lastMod ? { lastModified: lastMod } : {}),
        changeFrequency: "weekly",
        priority: 0.8,
      };
    });

  const blogPages: MetadataRoute.Sitemap = catalog.blogs
    .filter((article) => (article.status ?? "published") === "published")
    .map((article) => {
      const lastMod = parseLastModified(article.updatedAt);
      return {
        url: `${SITE_URL}/blog/${encodeURIComponent(article.slug)}/`,
        ...(lastMod ? { lastModified: lastMod } : {}),
        changeFrequency: "monthly",
        priority: 0.75,
      };
    });

  return [...staticPages, ...categoryPages, ...productPages, ...blogPages];
}
