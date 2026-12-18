import type { Metadata } from "next";
import Link from "next/link";
import PageWithHeaderOffset from "@/components/layout/PageWithHeaderOffset";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Termos, Envios, Devoluções e Privacidade",
  description:
    "Consulte os Termos e Condições, prazos de entrega em Luanda e Angola, política de devoluções de 14 dias e política de privacidade da Ramos Glamour.",
  alternates: {
    canonical: "/termos",
  },
  openGraph: {
    title: "Termos e Condições | Ramos Glamour",
    description:
      "Informações sobre encomendas, envios em Luanda, devoluções e privacidade na boutique Ramos Glamour.",
    url: absoluteUrl("/termos"),
  },
};

export default function TermosPage() {
  return (
    <PageWithHeaderOffset>
      <main className="flex flex-1 flex-col bg-brand-bg">
        <section className="border-b border-brand-midnight/5 bg-brand-white py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">
              INFORMAÇÃO LEGAL
            </p>
            <h1 className="heading-luxury text-4xl font-light md:text-6xl">
              Termos &amp; <span className="italic">Condições</span>
            </h1>
            <p className="mt-6 text-xs tracking-widest text-brand-midnight/50 uppercase">
              Ramos Glamour · Luanda, Angola
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-3xl space-y-12 px-6 py-16 md:py-24">
          <article className="space-y-4">
            <h2 className="heading-luxury text-2xl font-light text-brand-midnight">
              1. Encomendas e Preços
            </h2>
            <p className="text-sm leading-relaxed text-brand-midnight/70">
              Todos os preços apresentados na loja online da Ramos Glamour são
              expressos em Kwanzas (AOA / Kz) e incluem os impostos aplicáveis.
              A confirmação final de disponibilidade e entrega é coordenada com
              o cliente após o registo da encomenda, incluindo acompanhamento
              direto via WhatsApp.
            </p>
          </article>

          <article className="space-y-4 border-t border-brand-midnight/5 pt-10">
            <h2 className="heading-luxury text-2xl font-light text-brand-midnight">
              2. Envios e Entregas em Luanda e Angola
            </h2>
            <p className="text-sm leading-relaxed text-brand-midnight/70">
              Realizamos entregas ao domicílio em toda a província de Luanda e
              envios para o território nacional angolano. O prazo estimado de
              entrega é de 2 a 5 dias úteis após a confirmação da encomenda.
            </p>
          </article>

          <article className="space-y-4 border-t border-brand-midnight/5 pt-10">
            <h2 className="heading-luxury text-2xl font-light text-brand-midnight">
              3. Trocas e Devoluções
            </h2>
            <p className="text-sm leading-relaxed text-brand-midnight/70">
              Dispõe de um prazo de 14 dias após a receção da sua encomenda para
              solicitar troca ou devolução gratuita, desde que a peça se
              encontre sem sinais de uso, com as etiquetas originais e na
              embalagem de origem. Por razões de higiene, perfumes abertos ou
              sem selo intacto não são elegíveis para devolução.
            </p>
          </article>

          <article className="space-y-4 border-t border-brand-midnight/5 pt-10">
            <h2 className="heading-luxury text-2xl font-light text-brand-midnight">
              4. Privacidade e Cookies
            </h2>
            <p className="text-sm leading-relaxed text-brand-midnight/70">
              Os dados pessoais fornecidos durante o registo e checkout são
              utilizados exclusivamente para o processamento de encomendas,
              entregas e suporte ao cliente. Cookies de análise (Google Analytics
              e Microsoft Clarity) são carregados apenas mediante o seu
              consentimento explícito no banner de privacidade.
            </p>
          </article>

          <article className="space-y-4 border-t border-brand-midnight/5 pt-10">
            <h2 className="heading-luxury text-2xl font-light text-brand-midnight">
              5. Apoio ao Cliente
            </h2>
            <p className="text-sm leading-relaxed text-brand-midnight/70">
              Para qualquer questão relacionada com encomendas, tamanhos ou
              políticas da loja, contacte-nos através do email{" "}
              <a
                href="mailto:geral@ramosglamour.com"
                className="underline hover:text-brand-gold"
              >
                geral@ramosglamour.com
              </a>{" "}
              ou pela nossa{" "}
              <Link href="/contacto" className="underline hover:text-brand-gold">
                página de contacto
              </Link>
              .
            </p>
          </article>
        </section>
      </main>
    </PageWithHeaderOffset>
  );
}
