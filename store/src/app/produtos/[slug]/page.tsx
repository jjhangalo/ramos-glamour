import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import {
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/actions/products";
import {
  absoluteUrl,
  getProductPath,
  inferBrandFromProductName,
} from "@/lib/seo";
import { formatPrice } from "@/lib/utils/format";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produto não encontrado",
      robots: { index: false, follow: true },
    };
  }

  const canonicalPath = getProductPath(product);
  const canonicalUrl = absoluteUrl(canonicalPath);
  const effectivePrice = product.promo_price ?? product.price;
  const formattedPrice = formatPrice(effectivePrice);
  const primaryCategory = product.categories?.[0]?.name;

  const baseDesc = product.description?.trim();
  const description = baseDesc
    ? `${baseDesc.slice(0, 125)}${baseDesc.length > 125 ? "..." : ""} — ${formattedPrice} com entrega em Luanda.`
    : `Compre ${product.name}${primaryCategory ? ` (${primaryCategory})` : ""} por ${formattedPrice} na Ramos Glamour. Boutique de luxo com entrega ao domicílio em Luanda, Angola.`;

  const primaryImage = product.images?.[0]?.url;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${product.name} | Ramos Glamour`,
      description,
      type: "website",
      url: canonicalUrl,
      images: primaryImage
        ? [
            {
              url: primaryImage,
              width: 1200,
              height: 630,
              alt: product.name,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Ramos Glamour`,
      description,
      images: primaryImage ? [primaryImage] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const canonicalPath = getProductPath(product);
  if (slug !== product.slug) {
    permanentRedirect(canonicalPath);
  }

  const relatedProducts = await getRelatedProducts(
    product.id,
    product.categories.map((c) => c.slug),
    4,
  );

  const canonicalUrl = absoluteUrl(canonicalPath);
  const effectivePrice = product.promo_price ?? product.price;
  const primaryCategory = product.categories?.[0];
  const brandName = inferBrandFromProductName(product.name);
  const totalStock =
    (product.variants?.length ?? 0) > 0
      ? product.variants!.reduce((sum, v) => sum + (v.is_available ? v.stock : 0), 0)
      : product.stock;

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((img) => img.url),
    description:
      product.description?.trim() ||
      `${product.name} disponível na Ramos Glamour em Luanda, Angola.`,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: brandName,
    },
    ...(primaryCategory ? { category: primaryCategory.name } : {}),
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "AOA",
      price: effectivePrice,
      itemCondition: "https://schema.org/NewCondition",
      availability:
        totalStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Ramos Glamour",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "AO",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 5,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "AO",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
  };

  if (product.review_count > 0) {
    productJsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(product.rating_avg.toFixed(1)),
      reviewCount: product.review_count,
    };
  }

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
    ...(primaryCategory
      ? [
          {
            "@type": "ListItem",
            position: 3,
            name: primaryCategory.name,
            item: absoluteUrl(`/categorias/${primaryCategory.slug}`),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: product.name,
            item: canonicalUrl,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: canonicalUrl,
          },
        ]),
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailView product={product} />

      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-[1400px] border-t border-brand-midnight/5 px-6 py-20 lg:px-12">
          <div className="mb-12 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-midnight/40">
              Curadoria Relacionada
            </p>
            <h2 className="heading-luxury mt-3 text-3xl font-light md:text-4xl">
              Também Pode <span className="italic">Gostar</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
