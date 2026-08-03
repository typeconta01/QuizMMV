import type { Metadata, Viewport } from "next";
import { MetaPixel } from "@/components/MetaPixel";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Método Multiplicador de Vendas | Diagnóstico Gratuito",
  description:
    "Descubra o principal gargalo da sua loja no Mercado Livre e aprenda a aumentar a exposição dos seus anúncios sem depender de anúncios pagos.",
  keywords: [
    "Mercado Livre",
    "aumentar visitas",
    "anúncios",
    "vendas",
    "Método Multiplicador de Vendas",
  ],
  openGraph: {
    title: "Método Multiplicador de Vendas",
    description:
      "Descubra o gargalo da sua loja e aumente suas oportunidades de venda.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#2563EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
