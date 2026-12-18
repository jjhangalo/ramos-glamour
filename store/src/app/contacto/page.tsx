import type { Metadata } from "next";
import Image from "next/image";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import {
  absoluteUrl,
  formatAngolaPhone,
  getWhatsAppNumber,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contacto e Encomendas em Luanda",
  description:
    "Entre em contacto com a Ramos Glamour em Luanda, Angola. Atendimento direto via WhatsApp e email para dúvidas sobre peças, tamanhos e entregas.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto | Ramos Glamour Luanda",
    description:
      "Atendimento personalizado via WhatsApp e email para encomendas de moda feminina, acessórios e perfumes em Luanda.",
    url: absoluteUrl("/contacto"),
  },
};

export default function ContactoPage() {
  const whatsappDigits = getWhatsAppNumber();
  const formattedPhone = whatsappDigits
    ? formatAngolaPhone(whatsappDigits)
    : null;

  return (
    <main className="flex flex-1 flex-col bg-brand-bg">
      {/* ── 1. The Quiet Invitation (Hero) ────────────────────────── */}
      <section className="relative flex min-h-[60vh] w-full flex-col items-center justify-center px-6 text-center">
        <div className="max-w-4xl space-y-8">
          <span className="text-[9px] font-bold tracking-[0.6em] text-brand-gold/60">
            REF. 004 // DIALOGUE
          </span>
          <h1 className="heading-luxury animate-slide-up text-4xl font-light leading-relaxed text-brand-midnight md:text-6xl">
            O diálogo é a extensão <br /> da nossa{" "}
            <span className="italic">curadoria</span>.
          </h1>
          <div className="mx-auto h-16 w-[1px] bg-brand-midnight/10" />
        </div>
      </section>

      {/* ── 2. The System (Contact Dossier) ───────────────────────── */}
      <section className="mx-auto w-full max-w-[1400px] px-6 py-24 md:px-12 lg:py-48">
        <div className="grid gap-24 lg:grid-cols-2">
          {/* Acessos (Direct Channels) */}
          <div className="space-y-16">
            <div className="space-y-4">
              <span className="text-[9px] font-bold tracking-[0.4em] text-brand-gold/60">
                01 // ACESSO DIRETO
              </span>
              <h2 className="heading-luxury text-2xl font-light tracking-wide text-brand-midnight uppercase">
                Canais
              </h2>
            </div>

            <div className="space-y-12">
              {whatsappDigits && formattedPhone && (
                <div className="space-y-2">
                  <p className="text-[9px] font-bold tracking-[0.3em] text-brand-midnight/30 uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-medium tracking-[0.2em] text-brand-midnight hover:text-brand-gold transition-colors"
                  >
                    {formattedPhone}
                  </a>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-[9px] font-bold tracking-[0.3em] text-brand-midnight/30 uppercase">
                  Email
                </p>
                <a
                  href="mailto:geral@ramosglamour.com"
                  className="block text-sm font-medium tracking-[0.2em] text-brand-midnight hover:text-brand-gold transition-colors"
                >
                  GERAL@RAMOSGLAMOUR.COM
                </a>
              </div>

              <div className="space-y-2">
                <p className="text-[9px] font-bold tracking-[0.3em] text-brand-midnight/30 uppercase">
                  Presença
                </p>
                <p className="text-sm font-medium tracking-[0.2em] text-brand-midnight">
                  LUANDA, ANGOLA
                </p>
              </div>
            </div>
          </div>

          {/* Requisição (The Form) */}
          <div className="space-y-16 bg-white p-8 md:p-16 shadow-sm border border-brand-midnight/5">
            <div className="space-y-4">
              <span className="text-[9px] font-bold tracking-[0.4em] text-brand-gold/60">
                02 // REQUISIÇÃO
              </span>
              <h2 className="heading-luxury text-2xl font-light tracking-wide text-brand-midnight uppercase">
                Dossier de Contacto
              </h2>
            </div>

            <ContactFormClient whatsappDigits={whatsappDigits} />
          </div>
        </div>
      </section>

      {/* ── 3. Observational Reality ────────────────────────────── */}
      <section className="relative h-[80vh] w-full overflow-hidden bg-brand-midnight/5 grayscale contrast-110">
        <Image
          src="/contacto-reality.png"
          alt="Ateliê Ramos Glamour em Luanda"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-brand-midnight/5" />
        <div className="absolute bottom-12 left-12">
          <span className="text-[9px] font-bold tracking-[0.4em] text-brand-white/50 uppercase">
            [ OBS. MT-04 // MATERIAL AT REST ]
          </span>
        </div>
      </section>
    </main>
  );
}
