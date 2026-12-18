import type { Metadata } from "next";
import { CheckoutConfirmationClient } from "@/components/checkout/CheckoutConfirmationClient";

export const metadata: Metadata = {
  title: "Confirmação da Encomenda",
  robots: { index: false, follow: false },
};

type CheckoutConfirmationPageProps = {
  searchParams?: Promise<{
    whatsapp?: string;
  }>;
};

export default async function CheckoutConfirmationPage({
  searchParams,
}: CheckoutConfirmationPageProps) {
  const params = (await searchParams) ?? {};

  return <CheckoutConfirmationClient whatsappUrl={params.whatsapp ?? null} />;
}
