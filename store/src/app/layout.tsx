import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { CookieConsentBanner } from "@/components/layout/CookieConsentBanner";
import { Footer } from "@/components/layout/Footer";
import { CartPreservedToast } from "@/components/auth/CartPreservedToast";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { PushInitializer } from "@/components/notifications/PushInitializer";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ramos Glamour | Boutique de Moda Feminina, Perfumes e Acessórios em Luanda",
    template: "%s | Ramos Glamour",
  },
  description:
    "Ramos Glamour — A sua boutique online de luxo em Luanda, Angola. Vestidos, calçado feminino, bolsas, acessórios e perfumes originais com entrega ao domicílio em Luanda.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ramos Glamour",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: SITE_URL,
    siteName: "Ramos Glamour",
    title: "Ramos Glamour | Boutique de Moda Feminina, Perfumes e Acessórios em Luanda",
    description:
      "Descubra vestidos, calçado, malas e perfumes originais na Ramos Glamour. Curadoria exclusiva com entregas em Luanda, Angola.",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Ramos Glamour — Boutique de Luxo em Luanda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramos Glamour | Moda Feminina, Perfumes e Acessórios em Luanda",
    description:
      "Boutique online de luxo em Luanda, Angola. Vestidos, bolsas, calçado e perfumes com entrega ao domicílio.",
    images: ["/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${cormorantGaramond.variable} ${outfit.variable} h-full overflow-x-hidden antialiased`}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="apple-mobile-web-app-title" content="Ramos Glamour" />
      </head>
      <body className="flex min-h-screen w-full flex-col overflow-x-hidden bg-brand-bg font-sans text-foreground">
        <PushInitializer />
        <CartPreservedToast />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieConsentBanner />
        <ToastProvider />
        <SpeedInsights />
      </body>
    </html>
  );
}
