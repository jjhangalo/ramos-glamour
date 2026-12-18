import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { ProductCard } from "@/components/product/ProductCard";
import { CatalogFilters } from "@/components/product/CatalogFilters";
import {
  getCategories,
  getProducts,
  getCategoryBySlug,
} from "@/lib/actions/products";
import { absoluteUrl } from "@/lib/seo";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams?: Promise<{
    ordem?: string;
    page?: string;
    busca?: string;
  }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sParams = (await searchParams) ?? {};
  const [category, products] = await Promise.all([
    getCategoryBySlug(slug),
    getProducts({ categorySlug: slug, limit: 1 }),
  ]);

  if (!category) {
    return {
      title: "Categoria não encontrada",
      robots: { index: false, follow: true },
    };
  }

  const canonicalPath = `/categorias/${category.slug}`;
  const hasFilterParams = Boolean(
    sParams.busca || sParams.ordem || (sParams.page && sParams.page !== "1"),
  );
  const shouldIndex = products.length > 0 && !hasFilterParams;

  const title = `${category.name} em Luanda — Coleção Feminina`;
  const description = `Explore a coleção de ${category.name} na Ramos Glamour em Luanda, Angola. Peças selecionadas de luxo e elegância com entrega ao domicílio.`;
  const ogImage = products[0]?.images?.[0]?.url;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: {
      index: shouldIndex,
      follow: true,
    },
    openGraph: {
      title: `${title} | Ramos Glamour`,
      description,
      type: "website",
      url: absoluteUrl(canonicalPath),
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: `${category.name} — Ramos Glamour`,
            },
          ]
        : [],
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const sParams = (await searchParams) ?? {};

  const [category, allCategories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
  ]);

  if (!category) {
    notFound();
  }

  const busca = sParams.busca;
  const page = sParams.page ? Math.max(1, parseInt(sParams.page, 10) || 1) : 1;
  const limit = 12;

  let order: "newest" | "price-asc" | "price-desc" = "newest";
  if (sParams.ordem === "preco-asc") order = "price-asc";
  if (sParams.ordem === "preco-desc") order = "price-desc";

  const products = await getProducts({
    categorySlug: slug,
    order,
    limit,
    page,
    search: busca,
  });

  const parentCategory = category.parent_id
    ? allCategories.find((c) => c.id === category.parent_id)
    : null;
  const childCategories = allCategories.filter(
    (c) => c.parent_id === category.id,
  );

  const canonicalUrl = absoluteUrl(`/categorias/${category.slug}`);
  const breadcrumbItems = [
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
    ...(parentCategory
      ? [
          {
            "@type": "ListItem",
            position: 3,
            name: parentCategory.name,
            item: absoluteUrl(`/categorias/${parentCategory.slug}`),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: category.name,
            item: canonicalUrl,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
            item: canonicalUrl,
          },
        ]),
  ];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name} — Ramos Glamour Luanda`,
      url: canonicalUrl,
      description: `Coleção de ${category.name} na Ramos Glamour em Luanda, Angola.`,
      inLanguage: "pt-AO",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    },
  ];

  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="bg-brand-white border-b border-brand-midnight/5 py-12 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-midnight/40"
          >
            <Link href="/" className="hover:text-brand-midnight transition-colors">
              INÍCIO
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link
              href="/catalogo"
              className="hover:text-brand-midnight transition-colors"
            >
              CATÁLOGO
            </Link>
            {parentCategory && (
              <>
                <ChevronRight className="h-3 w-3" />
                <Link
                  href={`/categorias/${parentCategory.slug}`}
                  className="hover:text-brand-midnight transition-colors"
                >
                  {parentCategory.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-3 w-3" />
            <span className="text-brand-midnight">{category.name}</span>
          </nav>

          <div className="flex flex-col items-center text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold mb-4">
              COLEÇÕES EM LUANDA
            </p>
            <h1 className="heading-luxury text-4xl font-light md:text-7xl">
              {category.name}
            </h1>
            <p className="mt-6 max-w-xl text-[11px] font-medium leading-relaxed tracking-widest text-brand-midnight/40 uppercase">
              Explore a nossa curadoria de {category.name} na Ramos Glamour em
              Luanda, Angola. Peças selecionadas com entrega ao domicílio.
            </p>

            {childCategories.length > 0 && (
              <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                {childCategories.map((child) => (
                  <Link
                    key={child.id}
                    href={`/categorias/${child.slug}`}
                    className="border border-brand-midnight/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-midnight/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-12 px-6 py-12 lg:flex-row lg:px-12 lg:py-20">
        <CatalogFilters
          categories={allCategories}
          activeCategory={slug}
          activeOrder={sParams.ordem}
          activeSearch={busca}
          totalProducts={products.length}
        />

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
                    href={`/categorias/${slug}?page=${page - 1}${busca ? `&busca=${busca}` : ""}${sParams.ordem ? `&ordem=${sParams.ordem}` : ""}`}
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
                    href={`/categorias/${slug}?page=${page + 1}${busca ? `&busca=${busca}` : ""}${sParams.ordem ? `&ordem=${sParams.ordem}` : ""}`}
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
                Nenhuma peça encontrada nesta categoria...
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
