import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";

import { ProductCard } from "@/components/product/ProductCard";
import { CatalogFilters } from "@/components/product/CatalogFilters";
import {
  getCategories,
  getPopulatedCategories,
  getProducts,
} from "@/lib/actions/products";
import { absoluteUrl } from "@/lib/seo";

type CatalogPageProps = {
  searchParams?: Promise<{
    categoria?: string;
    ordem?: string;
    page?: string;
    busca?: string;
    novidades?: string;
    promo?: string;
  }>;
};

export async function generateMetadata({
  searchParams,
}: CatalogPageProps): Promise<Metadata> {
  const params = (await searchParams) ?? {};
  const hasFilterParams = Boolean(
    params.busca ||
      params.ordem ||
      params.categoria ||
      params.promo ||
      params.novidades ||
      (params.page && params.page !== "1"),
  );

  const isPromo = params.promo === "true";
  const title = isPromo
    ? "Ofertas e Promoções de Moda Feminina em Luanda"
    : "Catálogo de Moda Feminina, Calçado, Bolsas e Perfumes em Luanda";
  const description = isPromo
    ? "Descubra peças selecionadas em promoção na Ramos Glamour. Moda feminina, bolsas, calçado e perfumes com entrega em Luanda, Angola."
    : "Explore o catálogo completo da Ramos Glamour em Luanda: vestidos, sapatos, mocassins, bolsas, acessórios e perfumes originais com entrega ao domicílio.";

  return {
    title,
    description,
    alternates: {
      canonical: "/catalogo",
    },
    ...(hasFilterParams ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${title} | Ramos Glamour`,
      description,
      url: absoluteUrl("/catalogo"),
    },
  };
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = (await searchParams) ?? {};
  const categoria = params.categoria;
  const busca = params.busca;
  const isNovidades = params.novidades === "true";
  const isPromo = params.promo === "true";
  const page = params.page ? Math.max(1, parseInt(params.page, 10) || 1) : 1;
  const limit = 12;

  let order: "newest" | "price-asc" | "price-desc" = "newest";
  if (params.ordem === "preco-asc") order = "price-asc";
  if (params.ordem === "preco-desc") order = "price-desc";

  const [products, categories, populatedCategories] = await Promise.all([
    getProducts({
      categorySlug: categoria === "todas" ? undefined : categoria,
      order,
      limit,
      page,
      search: busca,
      promoOnly: isPromo,
    }),
    getCategories(),
    getPopulatedCategories(),
  ]);

  const activeCategory = categories.find((c) => c.slug === categoria);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Catálogo",
        item: absoluteUrl("/catalogo"),
      },
    ],
  };

  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ── Editorial Page Header ───────────────────────────────────── */}
      <section className="bg-brand-white border-b border-brand-midnight/5 py-12 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="flex flex-col items-center text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold mb-4">
              COLEÇÕES
            </p>
            <h1 className="heading-luxury text-4xl font-light md:text-7xl">
              {activeCategory?.name ||
                (isNovidades ? "Novidades" : isPromo ? "Ofertas" : "O Catálogo")}
            </h1>
            <p className="mt-6 max-w-xl text-[11px] font-medium leading-relaxed tracking-widest text-brand-midnight/40 uppercase">
              Descubra a nossa curadoria exclusiva de peças desenhadas para elevar
              a sua essência. Entregas ao domicílio em Luanda, Angola.
            </p>

            {/* Crawlable SEO Category Pills */}
            {populatedCategories.length > 0 && (
              <nav
                aria-label="Explorar por categoria"
                className="mt-10 flex flex-wrap justify-center gap-2.5"
              >
                {populatedCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categorias/${cat.slug}`}
                    className="border border-brand-midnight/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-midnight/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                  >
                    {cat.name}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-12 px-6 py-12 lg:flex-row lg:px-12 lg:py-20">
        {/* ── Filter Component (Sidebar + Mobile Drawer) ───────────────── */}
        <CatalogFilters
          categories={categories}
          activeCategory={categoria}
          activeOrder={params.ordem}
          activeSearch={busca}
          totalProducts={products.length}
        />

        {/* ── Product Grid ───────────────────────────────────────────── */}
        <div className="flex-1 space-y-16">
          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-3">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className={cn(
                      "animate-in fade-in slide-in-from-bottom-4 fill-mode-both",
                      index < 9 && `stagger-${(index % 5) + 1}`,
                    )}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-8 pt-12 border-t border-brand-midnight/5">
                {page > 1 ? (
                  <Link
                    href={`/catalogo?page=${page - 1}${categoria ? `&categoria=${categoria}` : ""}${busca ? `&busca=${busca}` : ""}${params.ordem ? `&ordem=${params.ordem}` : ""}${isPromo ? "&promo=true" : ""}`}
                    className="text-[10px] font-bold tracking-[0.3em] text-brand-midnight/40 hover:text-brand-midnight"
                  >
                    ANTERIOR
                  </Link>
                ) : (
                  <span className="text-[10px] font-bold tracking-[0.3em] opacity-10 cursor-not-allowed">
                    ANTERIOR
                  </span>
                )}

                <span className="text-[11px] font-semibold tracking-widest text-brand-gold">
                  {page.toString().padStart(2, "0")}
                </span>

                {products.length === limit ? (
                  <Link
                    href={`/catalogo?page=${page + 1}${categoria ? `&categoria=${categoria}` : ""}${busca ? `&busca=${busca}` : ""}${params.ordem ? `&ordem=${params.ordem}` : ""}${isPromo ? "&promo=true" : ""}`}
                    className="text-[10px] font-bold tracking-[0.3em] text-brand-midnight/40 hover:text-brand-midnight"
                  >
                    PRÓXIMO
                  </Link>
                ) : (
                  <span className="text-[10px] font-bold tracking-[0.3em] opacity-10 cursor-not-allowed">
                    PRÓXIMO
                  </span>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <p className="heading-luxury text-2xl font-light italic opacity-30 mb-6">
                {isPromo
                  ? "De momento não temos peças em promoção..."
                  : "Nenhum tesouro encontrado..."}
              </p>
              <Link
                href="/catalogo"
                className="text-[10px] font-bold tracking-[0.3em] border-b border-brand-midnight/20 pb-1 hover:border-brand-gold transition-colors"
              >
                VER TODAS AS PEÇAS
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
