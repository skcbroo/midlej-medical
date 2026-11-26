import type { Metadata } from "next";
import Image from "next/image";
import { LPHeader } from "@/app/_hub/LPHeader";
import { LPClosing } from "@/app/_hub/LPClosing";
import { SmoothAnchor } from "@/app/_hub/SmoothAnchor";
import { StickyCTA } from "@/app/components/StickyCTA";
import { CREDITO_WHATSAPP_HREF } from "@/lib/leadConstants";

/* ================================================================
   /credito — Crédito / empréstimo para o público amplo (B2C).
   ----------------------------------------------------------------
   Frente de MASSA do Grupo Midlej: crédito pessoal, inclusive SEM
   garantia, "para o povão". Estética INSTITUCIONAL da home (navy
   #2E4659 / azul #4a6b8c), mas copy ACESSÍVEL e acolhedora — fala
   com quem precisa de dinheiro, não com investidor.

   Canal: SOMENTE WhatsApp (mesmo número das outras LPs), com
   mensagem pré-preenchida própria (CREDITO_WHATSAPP_*). A conversão
   é o clique no wa.me — capturado pelo GTM igual às demais LPs.

   ⚠️ COMPLIANCE (não violar): é uma operação de CRÉDITO, não de
   valor mobiliário — nenhuma menção a investimento/rentabilidade.
   NÃO prometer: aprovação ("aprovação garantida"), taxa, valor,
   prazo, "dinheiro na hora", "sem consulta" nem "grátis". Todo
   crédito é SUJEITO A ANÁLISE; condições (taxas, CET, prazo) só na
   proposta. Linguagem de "vale a conversa", nunca de garantia.

   ⚠️ A CONFIRMAR com o cliente antes de publicar: entidade legal +
   CNPJ da operação de crédito (o rodapé herda a da consultoria de
   valores mobiliários via LPClosing — pode não ser a correta) e se
   a Midlej é a credora ou intermediária/correspondente. Isso ajusta
   o disclaimer abaixo.
   ================================================================ */

export const metadata: Metadata = {
  title: "Crédito com gente de verdade do seu lado · Midlej Capital",
  description:
    "Precisa de dinheiro para resolver, realizar ou dar um fôlego no orçamento? A Midlej analisa o seu caso e estrutura um crédito sob medida — inclusive sem garantia. Atendimento humano pelo WhatsApp, sem a burocracia do banco.",
};

const WA_CTA_LABEL = "Simular meu empréstimo";

const DISCLAIMER =
  "A concessão de crédito está sujeita a análise e aprovação. Taxas, Custo Efetivo Total (CET), valor e prazo são definidos na proposta, conforme o perfil de cada pessoa — não há aprovação, valor ou taxa garantidos. Esta página tem caráter informativo e não constitui oferta vinculante, promessa de contratação nem oferta de valores mobiliários. Contrate crédito com responsabilidade e avalie sua capacidade de pagamento.";

function SectionTag({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <p className="text-[0.7rem] font-semibold tracking-widest uppercase mb-3" style={{ color: dark ? "rgba(255,255,255,0.50)" : "#4a6b8c" }}>
      {label}
    </p>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WaGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.135.559 4.14 1.532 5.875L0 24l6.27-1.504A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.014-1.382l-.36-.213-3.72.892.924-3.617-.234-.37A9.804 9.804 0 012.182 12c0-5.413 4.405-9.818 9.818-9.818S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
    </svg>
  );
}

/** CTA primário de WhatsApp da LP /credito (somente WhatsApp). */
function WhatsAppCTA({ size = "lg", className = "" }: { size?: "lg" | "md"; className?: string }) {
  const pad =
    size === "lg"
      ? "px-8 py-4 text-[1.0625rem] min-h-[52px]"
      : "px-6 py-3 text-sm min-h-[48px]";
  return (
    <a
      href={CREDITO_WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={WA_CTA_LABEL}
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold text-white shadow-md transition-all duration-200 hover:brightness-95 active:scale-[0.99] ${pad} ${className}`}
      style={{ backgroundColor: "#25D366" }}
    >
      <WaGlyph />
      {WA_CTA_LABEL}
    </a>
  );
}

export default function CreditoPage() {
  return (
    <main
      id="main"
      className="bg-white text-[#2E4659]"
      style={{ fontFamily: "var(--font-brand), ui-sans-serif, system-ui, sans-serif" }}
    >
      <LPHeader ctaLabel={WA_CTA_LABEL} ctaHref={CREDITO_WHATSAPP_HREF} ctaExternal />
      <SmoothAnchor />

      {/* ── Hero ── */}
      <section id="top" className="relative min-h-screen flex items-center">
        <Image
          src="/fotos_escritorio/4.jpeg"
          alt="Escritório Midlej Capital"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(46,70,89,0.70)" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-40 md:py-56 w-full">
          <p className="text-[0.7rem] font-semibold tracking-widest uppercase mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>
            Crédito Midlej · Simples e sem enrolação
          </p>
          <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-white mb-8 max-w-[18ch]">
            O dinheiro que você precisa, com gente de verdade do seu lado.
          </h1>
          <p className="text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-relaxed mb-6 max-w-[46ch]" style={{ color: "rgba(255,255,255,0.82)" }}>
            Para resolver o que não pode esperar, tirar um projeto do papel ou dar um fôlego no orçamento. Crédito sob medida, inclusive sem garantia.
          </p>
          <p className="text-[clamp(0.95rem,1.4vw,1.0625rem)] leading-relaxed mb-14 max-w-[44ch]" style={{ color: "rgba(255,255,255,0.62)" }}>
            Você conversa com uma pessoa, não com um robô. A gente entende o seu caso e mostra as condições de forma clara — antes de você assinar qualquer coisa.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <WhatsAppCTA size="lg" />
            <a
              href="#como-funciona"
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-lg text-sm font-semibold text-white border border-white/30 hover:border-white/60 transition-colors duration-200"
            >
              Como funciona <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ── Para que serve ── */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-36">
          <div className="max-w-[52ch] mb-14 md:mb-20">
            <SectionTag label="Para o que você precisar" />
            <h2 className="text-[clamp(1.875rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-tight" style={{ color: "#2E4659" }}>
              O crédito é o meio. O que importa é o que ele resolve pra você.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Sair de uma dívida cara",
                body: "Junte o que está espalhado em cartão, cheque especial e parcelas caras em um crédito com condições mais organizadas.",
              },
              {
                title: "Realizar um projeto",
                body: "A reforma, o curso, o carro, o começo do negócio. Aquilo que você adia há tempo por falta de um empurrão.",
              },
              {
                title: "Atravessar um imprevisto",
                body: "A conta que apareceu de surpresa, a emergência da família. Um recurso para passar por ela com a cabeça mais tranquila.",
              },
              {
                title: "Dar fôlego ao mês",
                body: "Capital de giro para o seu negócio ou um respiro no orçamento, para não sufocar o caixa num momento apertado.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-[#EDEFF2] bg-white p-7 shadow-sm flex flex-col gap-3">
                <h3 className="text-[1.0625rem] font-bold leading-snug" style={{ color: "#2E4659" }}>{c.title}</h3>
                <p className="text-[0.9375rem] leading-[1.65]" style={{ color: "#6B7B8D" }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Como funciona ── */}
      <section id="como-funciona" style={{ backgroundColor: "#F5F7FA" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-36">
          <SectionTag label="Como funciona" />
          <h2 className="text-[clamp(1.875rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-tight mb-6 max-w-[22ch]" style={{ color: "#2E4659" }}>
            Do primeiro "oi" à resposta — sem labirinto.
          </h2>
          <p className="text-[1.0625rem] leading-relaxed mb-16 max-w-[52ch]" style={{ color: "#6B7B8D" }}>
            Um caminho curto e conduzido ao seu lado. Você não precisa entender de banco — é pra isso que a gente está aqui.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                n: "01",
                title: "Chame no WhatsApp",
                body: "Sem formulário comprido. Você manda uma mensagem e já fala com uma pessoa do time.",
              },
              {
                n: "02",
                title: "Conte o que você precisa",
                body: "Quanto, para quê e como está o seu momento. Quanto mais claro, melhor a gente te ajuda.",
              },
              {
                n: "03",
                title: "A gente analisa o seu caso",
                body: "Olhamos o que faz sentido pra você e buscamos a melhor condição possível para o seu perfil.",
              },
              {
                n: "04",
                title: "Você decide com tudo na mesa",
                body: "Apresentamos as condições de forma clara. Se fizer sentido, seguimos; a decisão é sempre sua.",
              },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-white border border-[#EDEFF2] p-7 shadow-sm flex flex-col gap-4">
                <span className="text-[clamp(1.75rem,3vw,2.25rem)] font-light leading-none tabular-nums" style={{ color: "#4a6b8c" }}>
                  {s.n}
                </span>
                <h3 className="text-[1.0625rem] font-bold leading-snug" style={{ color: "#2E4659" }}>{s.title}</h3>
                <p className="text-[0.9375rem] leading-[1.6]" style={{ color: "#6B7B8D" }}>{s.body}</p>
              </div>
            ))}
          </div>
          <p className="text-[0.8rem] leading-relaxed mt-10 max-w-[70ch]" style={{ color: "#9BA8B5" }}>
            A concessão de crédito depende de análise e aprovação. As condições finais (taxas, CET, valor e prazo) são apresentadas na proposta, conforme o seu perfil.
          </p>
          <div className="mt-10">
            <WhatsAppCTA size="lg" />
          </div>
        </div>
      </section>

      {/* ── Por que a Midlej ── */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-36">
          <SectionTag label="Por que a Midlej" />
          <h2 className="text-[clamp(1.875rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-tight mb-16 max-w-[26ch]" style={{ color: "#2E4659" }}>
            Um jeito de tratar crédito que você não encontra no banco.
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Gente de verdade", body: "Você fala com uma pessoa que te escuta e explica, não com uma esteira automática que te trata como número." },
              { label: "Sem letra miúda", body: "As condições na mesa, em português claro, antes de você assinar. Nada de surpresa escondida no contrato." },
              { label: "Sem a burocracia do banco", body: "Um processo direto, pensado para quem precisa resolver — não para fazer você desistir no meio do caminho." },
              { label: "Do seu lado da mesa", body: "A Midlej nasceu lidando com crédito todos os dias. Essa experiência trabalha a seu favor, para buscar a melhor saída." },
            ].map((c) => (
              <div key={c.label} className="rounded-xl border border-[#EDEFF2] bg-white p-7 shadow-sm">
                <dt className="text-sm font-bold mb-3" style={{ color: "#2E4659" }}>{c.label}</dt>
                <dd className="text-[0.9375rem] leading-[1.65]" style={{ color: "#6B7B8D" }}>{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Reassurance — "mesmo que o banco tenha complicado" ── */}
      <section style={{ backgroundColor: "#4a6b8c" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-36">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            <div className="col-span-full md:col-span-7">
              <SectionTag label="Vale a conversa" dark />
              <h2 className="text-[clamp(1.875rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-tight text-white mb-6 max-w-[22ch]">
                Se o banco complicou, não desista antes de conversar.
              </h2>
              <p className="text-[1.0625rem] leading-[1.65] mb-6 max-w-[52ch]" style={{ color: "rgba(255,255,255,0.78)" }}>
                Cada pessoa tem uma história, e ela não cabe numa pontuação automática. Aqui, a gente olha o seu caso de perto antes de dizer qualquer coisa.
              </p>
              <p className="text-[1.0625rem] leading-[1.65] max-w-[52ch]" style={{ color: "rgba(255,255,255,0.60)" }}>
                Não prometemos milagre nem aprovação garantida — isso seria desonesto. Prometemos te ouvir, ser claro sobre o que é possível e te tratar com respeito, dê no que der.
              </p>
            </div>
            <div className="col-span-full md:col-span-4 md:col-start-9">
              <div className="rounded-2xl p-8" style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)" }}>
                <p className="text-[0.7rem] font-semibold tracking-widest uppercase mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
                  O combinado é simples
                </p>
                <p className="text-[1.25rem] leading-[1.4] font-semibold text-white mb-6">
                  Você conta o que precisa. A gente diz, com clareza, o que dá pra fazer.
                </p>
                <p className="text-[0.95rem] leading-[1.6]" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Sem compromisso de fechar. A conversa é sua, e você decide no seu tempo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing — somente WhatsApp ── */}
      <LPClosing
        eyebrow="Comece por uma conversa"
        headline="Conte o que você precisa. O primeiro passo é no WhatsApp."
        body="Sem formulário comprido e sem compromisso. Você manda uma mensagem, explica o seu momento e a gente mostra, com clareza, quais são os caminhos possíveis pra você."
        ctaLabel={WA_CTA_LABEL}
        origin="LP · Crédito"
        disclaimer={DISCLAIMER}
        contact="whatsapp"
        whatsappHref={CREDITO_WHATSAPP_HREF}
      />

      {/* Barra fixa mobile → WhatsApp */}
      <StickyCTA
        label={WA_CTA_LABEL}
        href={CREDITO_WHATSAPP_HREF}
        external
        variant="whatsapp"
      />
    </main>
  );
}
