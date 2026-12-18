import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/catalogo",
        "/categorias",
        "/produtos",
        "/novidades",
        "/empresa",
        "/contacto",
        "/termos",
      ],
      disallow: ["/carrinho", "/checkout", "/perfil", "/auth", "/api"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
