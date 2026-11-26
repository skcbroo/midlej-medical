import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crédito com gente de verdade do seu lado · Midlej Capital",
  description:
    "Precisa de dinheiro para resolver, realizar ou dar um fôlego no orçamento? A Midlej analisa o seu caso e estrutura um crédito sob medida — inclusive sem garantia. Atendimento humano pelo WhatsApp, sem a burocracia do banco. Simule em uma conversa.",
  alternates: { canonical: "https://credito.midlejcapital.com.br/" },
  openGraph: {
    title: "Crédito sem complicação, com gente que te atende de verdade · Midlej",
    description:
      "Empréstimo sob medida para o que você precisa, inclusive sem garantia. Atendimento humano, condições claras antes de assinar. Simule pelo WhatsApp.",
    type: "website",
    locale: "pt_BR",
    url: "https://credito.midlejcapital.com.br/",
  },
  robots: { index: true, follow: true },
};

export default function CreditoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
