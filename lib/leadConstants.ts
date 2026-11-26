// Constants shared between client (LeadForm) and server (LeadSchema).
// Kept zod-free so importing from the client doesn't pull zod into the bundle.

export const BR_UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
  "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
  "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

export type BrUf = (typeof BR_UFS)[number];

// Snapshot stored with each lead in the backend for legal record.
// Kept brief on purpose — the page is not LGPD-heavy.
export const CONSENT_TEXT =
  "Ao enviar, autorizo a Midlej Capital a entrar em contato pelo WhatsApp informado sobre a mentoria e o envio deste material.";

export const MIDLEJ_WHATSAPP_NUMBER = "5561996204646";
export const MIDLEJ_WHATSAPP_HREF = `https://wa.me/${MIDLEJ_WHATSAPP_NUMBER}`;

// Canal de contato da LP /plenomed (teste: somente WhatsApp).
// Mensagem pré-preenchida exigida pelo briefing; URL-encode no link.
export const PLENOMED_WHATSAPP_MESSAGE =
  "Olá! Sou médico(a) e quero avaliar a proteção do meu patrimônio.";
export const PLENOMED_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  PLENOMED_WHATSAPP_MESSAGE,
)}`;

// Canal de contato da LP /consorcio (teste: somente WhatsApp).
export const CONSORCIO_WHATSAPP_MESSAGE =
  "Olá! Quero entender como usar consórcio para alavancar meu patrimônio em imóveis e ativos reais.";
export const CONSORCIO_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  CONSORCIO_WHATSAPP_MESSAGE,
)}`;

/* ─────────────────────────────────────────────────────────
   LP /credito — Crédito / empréstimo (público amplo, B2C)
   Produto de massa: crédito pessoal, inclusive sem garantia.
   Tom institucional da home, copy acessível ("povão"). Canal:
   SOMENTE WhatsApp, com mensagem pré-preenchida própria.
   ⚠️ Compliance: sem prometer aprovação, taxa, valor ou prazo;
   sem "aprovação garantida", "sem consulta" ou "dinheiro na hora".
   Crédito sempre sujeito a análise. Condições (taxas, CET, prazo)
   só na proposta. Não é oferta de valor mobiliário.
   ───────────────────────────────────────────────────────── */
export const CREDITO_WHATSAPP_MESSAGE =
  "Olá! Quero simular um empréstimo com a Midlej.";
export const CREDITO_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  CREDITO_WHATSAPP_MESSAGE,
)}`;

// Canal de contato da LP /cfo (servidores públicos — somente WhatsApp).
export const CFO_WHATSAPP_MESSAGE =
  "Olá! Sou servidor público e quero transformar minha estabilidade em patrimônio e renda para o futuro. Quero avaliar meu planejamento com a Midlej.";
export const CFO_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  CFO_WHATSAPP_MESSAGE,
)}`;

// Canal de contato da LP /raiox (investimentos — WhatsApp + formulário).
export const RAIOX_WHATSAPP_MESSAGE =
  "Olá! Tenho um valor para investir e quero fazer o Raio-X da minha carteira com a Midlej.";
export const RAIOX_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  RAIOX_WHATSAPP_MESSAGE,
)}`;

/* LP /raiox-b — variante B do teste A/B (27/07/2026).
   A = /raiox (longa, formulário multi-step + WhatsApp).
   B = /raiox-b (curta, SOMENTE WhatsApp — sem formulário).
   ⚠️ A mensagem pré-preenchida é DELIBERADAMENTE diferente da variante A:
   é o que permite ao time saber, no próprio WhatsApp, de qual LP veio o
   contato — sem depender de UTM (que se perde na transição pro app). */
export const RAIOX_B_WHATSAPP_MESSAGE =
  "Olá! Vi a página do Raio-X e quero saber onde investir meu dinheiro.";
export const RAIOX_B_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  RAIOX_B_WHATSAPP_MESSAGE,
)}`;

/* ─────────────────────────────────────────────────────────
   LP /lucas — página pessoal do Lucas Midlej (bio do Instagram).
   Somente WhatsApp, mensagem pré-preenchida. O tráfego vem da bio,
   então anexamos as UTMs da URL à mensagem quando presentes — a
   origem viaja para dentro da conversa (buildLucasWhatsappHref).
   ───────────────────────────────────────────────────────── */

export const LUCAS_WHATSAPP_MESSAGE = "Vim pela página do Lucas Midlej";
export const LUCAS_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  LUCAS_WHATSAPP_MESSAGE,
)}`;

/**
 * Monta o link do WhatsApp da /lucas com a mensagem de rastreio. Quando o
 * visitante chega com UTMs (bio do Instagram, campanhas), elas são anexadas
 * à mensagem para que a origem viaje para dentro da conversa. Mantido
 * zod-free / sem dependência de browser: `search` é injetado pelo chamador
 * (client component lê window.location.search).
 */
export function buildLucasWhatsappHref(source: string, search?: string): string {
  const parts: string[] = [`ref: ${source}`];

  if (search) {
    const params = new URLSearchParams(search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
      const value = params.get(key);
      if (value) parts.push(`${key}: ${value}`);
    }
  }

  const message = `${LUCAS_WHATSAPP_MESSAGE} (${parts.join(" | ")})`;
  return `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;
}

/* ─────────────────────────────────────────────────────────
   LP /raiox — Raio-X da Carteira (form de qualificação)
   Opções compartilhadas entre o form (client) e o schema (server).
   Mantidas zod-free aqui de propósito.
   ───────────────────────────────────────────────────────── */

// Situação atual do investidor (1ª pergunta do form multi-step).
export const RAIOX_SITUACOES = [
  "Já invisto e quero uma segunda opinião",
  "Recebi herança ou liquidez recente",
  "Estou insatisfeito com meu banco ou assessor",
  "Quero começar a organizar meu patrimônio",
] as const;
export type RaioxSituacao = (typeof RAIOX_SITUACOES)[number];

// Faixa de patrimônio investido (ou a investir). Usada apenas para
// ROTEAR o atendimento (score interno) — NÃO é barreira de exclusão:
// o público é qualquer pessoa com capacidade de contratar consultoria.
export const RAIOX_PATRIMONIOS = [
  "Até R$ 300 mil",
  "R$ 300 mil a R$ 1 milhão",
  "R$ 1 a 5 milhões",
  "Acima de R$ 5 milhões",
] as const;
export type RaioxPatrimonio = (typeof RAIOX_PATRIMONIOS)[number];

export const RAIOX_PROFISSOES = [
  "Médico(a)",
  "Servidor(a) público",
  "Empresário(a)",
  "Aposentado(a)",
  "Outra",
] as const;
export type RaioxProfissao = (typeof RAIOX_PROFISSOES)[number];

// Consentimento específico do Raio-X (form pede e-mail além de WhatsApp).
export const RAIOX_CONSENT_TEXT =
  "Autorizo a Midlej Capital a entrar em contato pelo WhatsApp e e-mail informados sobre o Raio-X da Carteira e concordo com a Política de Privacidade.";

/* ─────────────────────────────────────────────────────────
   LP /blindagem — Proteção patrimonial internacional (dólar)
   Produto internacional (seguro de vida dolarizado). Sem menção
   à CVM em nenhum ponto — não é valor mobiliário local.
   Público: quem vê risco no Brasil, quer dolarizar e exclusividade.
   ───────────────────────────────────────────────────────── */

export const BLINDAGEM_WHATSAPP_MESSAGE =
  "Olá! Quero entender como proteger meu patrimônio fora do Brasil, em dólar, com a Midlej.";
export const BLINDAGEM_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  BLINDAGEM_WHATSAPP_MESSAGE,
)}`;

// O que motiva o interesse na proteção internacional (1ª pergunta).
export const BLINDAGEM_MOTIVACOES = [
  "Não confio no rumo do Brasil e quero reduzir esse risco",
  "Quero proteger meu poder de compra em dólar",
  "Quero transmitir patrimônio à família sem inventário",
  "Temo bloqueio, confisco ou mudança de regra sobre meus ativos",
] as const;
export type BlindagemMotivacao = (typeof BLINDAGEM_MOTIVACOES)[number];

// Faixa de patrimônio a proteger no exterior. Só ROTEIA o atendimento
// (score interno) — não é barreira de exclusão.
export const BLINDAGEM_FAIXAS = [
  "Começando a estruturar / até R$ 500 mil",
  "R$ 500 mil a R$ 2 milhões",
  "R$ 2 a 10 milhões",
  "Acima de R$ 10 milhões",
] as const;
export type BlindagemFaixa = (typeof BLINDAGEM_FAIXAS)[number];

// Horizonte pretendido para a proteção (contextualiza a conversa).
export const BLINDAGEM_HORIZONTES = [
  "Proteção de longo prazo (10 anos ou mais)",
  "Médio prazo (5 a 10 anos)",
  "Ainda estou avaliando o horizonte",
] as const;
export type BlindagemHorizonte = (typeof BLINDAGEM_HORIZONTES)[number];

export const BLINDAGEM_CONSENT_TEXT =
  "Autorizo a Midlej Capital a entrar em contato pelo WhatsApp e e-mail informados sobre proteção patrimonial internacional e concordo com a Política de Privacidade.";

/* ─────────────────────────────────────────────────────────
   LP /objetivos — Planejamento orientado a objetivos de vida
   Captura direta (script "Riscos Ocultos", 24/08/2026): 4 campos,
   nome + WhatsApp + patrimônio investido + experiência prévia.
   As faixas ROTEIAM o atendimento (score interno), não excluem
   ninguém. Rótulos aplicados EXATAMENTE como no script da LP.
   ───────────────────────────────────────────────────────── */

export const OBJETIVOS_PATRIMONIOS = [
  "Até R$ 50k",
  "R$ 50k–200k",
  "R$ 200k–500k",
  "R$ 500k–1M",
  "Acima de R$ 1M",
] as const;
export type ObjetivosPatrimonio = (typeof OBJETIVOS_PATRIMONIOS)[number];

export const OBJETIVOS_EXPERIENCIAS = [
  "Nunca investi",
  "Só renda fixa/CDI",
  "Já diversifiquei",
] as const;
export type ObjetivosExperiencia = (typeof OBJETIVOS_EXPERIENCIAS)[number];

export const OBJETIVOS_CONSENT_TEXT =
  "Autorizo a Midlej Capital a entrar em contato pelo WhatsApp informado sobre o meu planejamento e concordo com a Política de Privacidade.";

/* ─────────────────────────────────────────────────────────
   LP /exercicios-findos — Antecipação de exercícios findos
   Público: servidor público do DF com exercícios findos a receber.
   Produto: cessão de crédito (a Midlej paga à vista e assume a espera).
   NÃO é investimento — sem CVM, sem promessa de valor/prazo.
   Canais: formulário (lead por e-mail) + WhatsApp com mensagem própria.
   ───────────────────────────────────────────────────────── */

export const EXFINDOS_WHATSAPP_MESSAGE =
  "Olá! Sou servidor público do DF e quero antecipar meus exercícios findos com a Midlej.";
export const EXFINDOS_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  EXFINDOS_WHATSAPP_MESSAGE,
)}`;

export const EXFINDOS_CONSENT_TEXT =
  "Autorizo a Midlej Capital a entrar em contato pelo WhatsApp informado para analisar a antecipação dos meus exercícios findos e concordo com a Política de Privacidade.";

/* ─────────────────────────────────────────────────────────
   LP /carta — Carta Midlej (newsletter de mercado)
   Topo de funil: captura de e-mail para a leitura semanal.
   Consentimento próprio de newsletter (opt-in de e-mail), com
   direito de cancelamento explícito.
   ───────────────────────────────────────────────────────── */

export const NEWSLETTER_CONSENT_TEXT =
  "Autorizo a Midlej Capital a me enviar a Carta Midlej e comunicações por e-mail. Posso cancelar quando quiser.";

/* ─────────────────────────────────────────────────────────
   LP /advogados — Antecipação de honorários (Nexos Ativos)
   Frente B2B jurídica. NÃO é investimento (sem CVM) e NÃO é a
   marca Midlej/CFO: é a Nexos Ativos (braço de originação do
   Grupo Midlej) falando com ADVOGADOS trabalhistas.
   Produto: cessão de crédito (art. 286 CC) dos honorários do
   próprio advogado — sucumbência (direito autônomo, art. 23
   EOAB) e/ou contratuais. Pagamento à vista.
   ⚠️ Sem prometer deságio/valor garantido; sem "grátis"
   ("sem taxa de análise"); sem comissão por indicação; a Nexos
   NÃO presta serviços jurídicos.
   Canais: formulário (lead por e-mail) + WhatsApp próprio.
   ───────────────────────────────────────────────────────── */

export const ADVOGADOS_WHATSAPP_MESSAGE =
  "Olá! Sou advogado(a) e quero uma proposta de antecipação dos meus honorários.";
export const ADVOGADOS_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  ADVOGADOS_WHATSAPP_MESSAGE,
)}`;

// Faixa de honorários a antecipar (roteia o atendimento, não exclui).
// A última opção é escape de baixa fricção para o cético.
export const ADVOGADOS_FAIXAS = [
  "Até R$ 50 mil",
  "R$ 50 mil a R$ 200 mil",
  "R$ 200 mil a R$ 500 mil",
  "Acima de R$ 500 mil",
  "Prefiro informar depois",
] as const;
export type AdvogadosFaixa = (typeof ADVOGADOS_FAIXAS)[number];

export const ADVOGADOS_CONSENT_TEXT =
  "Autorizo a Nexos Ativos (Grupo Midlej) a entrar em contato pelo WhatsApp informado para analisar a antecipação dos meus honorários e concordo com a Política de Privacidade.";

/* ─────────────────────────────────────────────────────────
   LP /special-situations — Investimento em ativos judiciais
   trabalhistas (special situations / direitos creditórios).
   Público: investidor com capital buscando um ativo real e
   descorrelacionado. NÃO é consultoria de valores mobiliários
   (sem CVM). Captação de investidor por AGENDAMENTO de conversa.
   ⚠️ Sem prometer rentabilidade/retorno; sem "grátis". A faixa de
   capital ROTEIA a conversa (score interno) — não exclui ninguém
   nem aparece como ticket mínimo na copy.
   ───────────────────────────────────────────────────────── */

export const SPECIAL_WHATSAPP_MESSAGE =
  "Olá! Tenho capital para investir e quero entender os ativos judiciais trabalhistas da Midlej.";
export const SPECIAL_WHATSAPP_HREF = `${MIDLEJ_WHATSAPP_HREF}?text=${encodeURIComponent(
  SPECIAL_WHATSAPP_MESSAGE,
)}`;

// Faixa de capital disponível para investir (OPCIONAL). Só ROTEIA o
// atendimento (score interno) — não é barreira de exclusão e não aparece
// como ticket mínimo na página. Última opção = escape de baixa fricção.
export const SPECIAL_FAIXAS = [
  "Até R$ 100 mil",
  "R$ 100 mil a R$ 500 mil",
  "R$ 500 mil a R$ 2 milhões",
  "Acima de R$ 2 milhões",
  "Prefiro informar na conversa",
] as const;
export type SpecialFaixa = (typeof SPECIAL_FAIXAS)[number];

export const SPECIAL_CONSENT_TEXT =
  "Autorizo a Midlej a entrar em contato pelo telefone e e-mail informados para agendar uma conversa sobre o investimento em ativos judiciais e concordo com a Política de Privacidade.";
