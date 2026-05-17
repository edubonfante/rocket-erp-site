import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rocket ERP — Gestão financeira para restaurantes",
  description:
    "DRE mensal, CMV semanal, conciliação bancária e relatórios em um único sistema. Feito por quem entende de food service. Mais de 400 clientes e R$90M em faturamento gerenciado.",
  keywords: ["ERP restaurante", "DRE restaurante", "CMV food service", "gestão financeira restaurante", "Rocket ERP"],
  authors: [{ name: "Rocket Consultoria" }],
  openGraph: {
    title: "Rocket ERP — Gestão financeira para restaurantes",
    description: "O ERP que fala a língua do seu restaurante.",
    url: "https://rocketconsultoria.com",
    siteName: "Rocket ERP",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rocket ERP",
    description: "Gestão financeira completa para food service.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
