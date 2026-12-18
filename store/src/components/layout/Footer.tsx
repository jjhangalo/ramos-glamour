import Link from "next/link";
import Image from "next/image";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { getSocialLinks, getWhatsAppNumber } from "@/lib/seo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappDigits = getWhatsAppNumber();
  const socialLinks = getSocialLinks();

  const shopLinks = [
    { href: "/catalogo", label: "Colecções" },
    { href: "/novidades", label: "Novidades" },
    { href: "/categorias/roupa-feminina", label: "Roupa Feminina" },
    { href: "/categorias/calcados", label: "Calçados" },
    { href: "/categorias/acessorios", label: "Acessórios & Bolsas" },
    { href: "/categorias/beleza", label: "Perfumes & Beleza" },
  ];

  const brandLinks = [
    { href: "/empresa", label: "A Marca" },
    { href: "/contacto", label: "Contacto" },
    { href: "/termos", label: "Termos & Condições" },
  ];

  return (
    <footer className="w-full bg-brand-midnight text-brand-white pt-24 pb-12">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-4">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-1 space-y-8">
            <Link href="/" className="inline-block">
              <div className="relative h-10 w-32">
                <Image
                  src="/logo-gold.png"
                  alt="Ramos Glamour"
                  fill
                  className="object-contain"
                  sizes="128px"
                />
              </div>
            </Link>
            <p className="text-[11px] leading-relaxed tracking-widest text-brand-white/50 max-w-xs">
              Elevando a essência feminina através de colecções exclusivas e
              curadoria de luxo. A sua boutique digital de referência em Luanda,
              Angola.
            </p>
          </div>

          {/* Column 2: Shop */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em]">
              LOJA
            </h3>
            <ul className="space-y-4">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[11px] font-medium tracking-widest text-brand-white/40 transition-colors hover:text-brand-white"
                  >
                    {link.label.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Brand */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em]">
              INSTITUCIONAL
            </h3>
            <ul className="space-y-4">
              {brandLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[11px] font-medium tracking-widest text-brand-white/40 transition-colors hover:text-brand-white"
                  >
                    {link.label.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter/Contact */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em]">
              NEWSLETTER
            </h3>
            <p className="text-[11px] text-brand-white/40 tracking-widest">
              Subscreva para receber as nossas colecções exclusivas.
            </p>
            <NewsletterForm whatsappDigits={whatsappDigits} />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-8 border-t border-brand-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-bold tracking-[0.2em] text-brand-white/20">
            © {currentYear} RAMOS GLAMOUR. TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[9px] font-bold tracking-[0.2em] text-brand-white/40 transition-colors hover:text-brand-white"
              >
                {social.label}
              </a>
            ))}
            {whatsappDigits && (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[9px] font-bold tracking-[0.2em] text-brand-white/40 transition-colors hover:text-brand-white"
              >
                WHATSAPP
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
