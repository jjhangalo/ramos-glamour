import { getPopulatedCategories, getProducts } from "@/lib/actions/products";
import { SITE_URL, getProductPath } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const [categories, products] = await Promise.all([
    getPopulatedCategories().catch(() => []),
    getProducts().catch(() => []),
  ]);

  const categoryLines =
    categories.length > 0
      ? categories
          .map((cat) => `- **${cat.name}**: ${SITE_URL}/categorias/${cat.slug}`)
          .join("\n")
      : "- Disponíveis em /catalogo";

  const productLines =
    products.length > 0
      ? products
          .map((p) => {
            const effectivePrice = p.promo_price ?? p.price;
            const formatted = new Intl.NumberFormat("pt-AO").format(
              effectivePrice,
            );
            return `- **${p.name}** (${formatted} Kz): ${SITE_URL}${getProductPath(p)}`;
          })
          .join("\n")
      : "- Ver catálogo atualizado em /catalogo";

  const content = `# Ramos Glamour
Ramos Glamour é uma boutique online de luxo sediada em Luanda, Angola, focada em moda feminina, calçado, bolsas, acessórios e perfumes originais.

## Contexto
Plataforma de e-commerce especializada no mercado angolano com entregas ao domicílio em Luanda.

## Páginas Principais
- **Página Inicial**: ${SITE_URL}/
- **Catálogo Geral**: ${SITE_URL}/catalogo
- **Novidades**: ${SITE_URL}/novidades
- **Sobre a Marca**: ${SITE_URL}/empresa
- **Contacto**: ${SITE_URL}/contacto
- **Termos, Envios e Devoluções**: ${SITE_URL}/termos

## Categorias Ativas
${categoryLines}

## Peças em Catálogo
${productLines}

## Dados Técnicos
- **Moeda**: Kwanza (AOA / Kz).
- **Pagamentos**: Pagamentos locais e transferências em Angola.
- **Logística**: Entregas ao domicílio em Luanda e território nacional (2 a 5 dias úteis).
- **Devoluções**: Gratuitas num prazo de 14 dias.
- **Stock**: Inventário atualizado em tempo real.

Sitemap: ${SITE_URL}/sitemap.xml`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
