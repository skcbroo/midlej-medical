"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  MIDLEJ_WHATSAPP_HREF,
  PLENOMED_WHATSAPP_HREF,
  CFO_WHATSAPP_HREF,
  RAIOX_WHATSAPP_HREF,
  RAIOX_B_WHATSAPP_HREF,
  EXFINDOS_WHATSAPP_HREF,
  ADVOGADOS_WHATSAPP_HREF,
  CREDITO_WHATSAPP_HREF,
} from "@/lib/leadConstants";

const GENERIC_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  "Olá! Gostaria de saber mais sobre os serviços da Midlej Consultoria.",
)}`;

// Teste de canal de contato: /dolar ainda usa SOMENTE formulário, então o
// ícone flutuante de WhatsApp não deve aparecer nessa página.
const HIDE_ON = new Set(["/dolar"]);

// LPs com link de WhatsApp específico (mensagem pré-preenchida própria).
const PAGE_HREF: Record<string, string> = {
  "/plenomed": PLENOMED_WHATSAPP_HREF,
  "/cfo": CFO_WHATSAPP_HREF,
  "/raiox": RAIOX_WHATSAPP_HREF,
  "/raiox-b": RAIOX_B_WHATSAPP_HREF,
  "/exercicios-findos": EXFINDOS_WHATSAPP_HREF,
  "/advogados": ADVOGADOS_WHATSAPP_HREF,
  "/credito": CREDITO_WHATSAPP_HREF,
};

// LPs que têm barra fixa de CTA no rodapé do mobile — sobe o botão flutuante
// para não sobrepor a barra. No desktop fica na posição padrão.
const RAISE_ON_MOBILE = new Set(["/plenomed", "/cfo", "/raiox", "/raiox-b", "/exercicios-findos", "/credito"]);

export function WhatsAppFloat() {
  const rawPath = usePathname();

  // No subdomínio dedicado (ex.: credito.midlejcapital.com.br) o middleware
  // reescreve "/" → "/credito", mas a URL na barra segue "/", então o
  // usePathname() devolve "/". Lemos o host no cliente para resolver o path
  // efetivo da LP e manter a mensagem pré-preenchida + o deslocamento mobile.
  const [subdomainPath, setSubdomainPath] = useState<string | null>(null);
  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (host.startsWith("credito.")) setSubdomainPath("/credito");
  }, []);

  const pathname = subdomainPath ?? rawPath;

  if (pathname && HIDE_ON.has(pathname)) return null;

  const href = (pathname && PAGE_HREF[pathname]) ?? GENERIC_HREF;
  const label = "Falar no WhatsApp";
  const position =
    pathname && RAISE_ON_MOBILE.has(pathname)
      ? "bottom-24 right-6 md:bottom-6"
      : "bottom-6 right-6";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`fixed ${position} z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95`}
      style={{ backgroundColor: "#25D366" }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.135.559 4.14 1.532 5.875L0 24l6.27-1.504A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.014-1.382l-.36-.213-3.72.892.924-3.617-.234-.37A9.804 9.804 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
      </svg>
    </a>
  );
}
