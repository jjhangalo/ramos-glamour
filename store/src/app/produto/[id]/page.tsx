import { notFound, permanentRedirect } from "next/navigation";

import { getProduct } from "@/lib/actions/products";
import { getProductPath } from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LegacyProductRedirectPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product || !product.is_active) {
    notFound();
  }

  permanentRedirect(getProductPath(product));
}
