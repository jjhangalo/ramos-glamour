import type { MetadataRoute } from "next";
import { getPopulatedCategories, getProducts } from "@/lib/actions/products";
import { SITE_URL, getProductPath } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { route: "", priority: 1, changeFrequency: "daily" },
    { route: "/catalogo", priority: 0.9, changeFrequency: "daily" },
    { route: "/novidades", priority: 0.85, changeFrequency: "daily" },
    { route: "/empresa", priority: 0.6, changeFrequency: "monthly" },
    { route: "/contacto", priority: 0.6, changeFrequency: "monthly" },
    { route: "/termos", priority: 0.4, changeFrequency: "yearly" },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority,
  }));

  try {
    const [categories, products] = await Promise.all([
      getPopulatedCategories(),
      getProducts(),
    ]);

    const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
      url: `${SITE_URL}/categorias/${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const productPages: MetadataRoute.Sitemap = products.map((product) => ({
      url: `${SITE_URL}${getProductPath(product)}`,
      lastModified: new Date(product.created_at),
      changeFrequency: "weekly",
      priority: 0.9,
    }));

    return [...staticPages, ...categoryPages, ...productPages];
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return staticPages;
  }
}
