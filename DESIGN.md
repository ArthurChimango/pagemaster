# DESIGN.md — PageMaster (`PM.`) · Sistema de Design & Direção de Arte

> **Cliente / Marca:** PageMaster (`PM.`) — Desenvolvedor de Sistemas Web, Landing Pages & Lojas Online  
> **Stack Alvo:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · GSAP 3 + ScrollTrigger · Lenis (único motor de smooth scroll) · Three.js (shader WebGL óptico)  
> **Estilo & Cores:** Azul e Branco Arquitetônico Cinematográfico (*Swiss-Brazilian Architectural Press & Precision Web Engineering*)  
> **Contato Oficial (Briefing):** WhatsApp `(34) 99977-8403` (`https://wa.me/5534999778403`) · Base: Uberlândia (MG) → Brasil · Instagram: `@pagemaster26` · Domínio: `pagemaster26.com.br`  
> **Fontes de Verdade Auditadas:** `PRODUCT.md`, `docs/brand-guidelines.md`, `assets/design-tokens.json`, `assets/design-tokens.css`, `app/lib/siteData.js`, `founder/brand.md`, `founder/one-pager.md`, `.assets/manifest.json`  
> **Última Atualização:** 2026-12-09

> **Nota de Alinhamento Comercial (WhatsApp):** O briefing atual informa o WhatsApp **`34999778403`** (`(34) 99977-8403`, com o 9º dígito). Os arquivos legados `app/lib/siteData.js` e `app/layout.js` trazem `553499778403` (`(34) 9977-8403`). Na implementação do novo site, adotar **`5534999778403` / `(34) 99977-8403`** como padrão único em links `wa.me`, cabeçalho, formulário, botão flutuante e JSON-LD.

---

## 1. Tese Visual & Posicionamento de Marca (`brand`)

### Tese Visual (Direção de Arte Azul & Branco)
**Precisão Suíço-Brasileira em Azul Cobalto e Branco Arquitetônico:** um estúdio direto de engenharia de sistemas web que foge tanto de templates genéricos de agência quanto de clichês neon de IA. A interface alterna superfícies **brancas limpas e papel gelo (`#FFFFFF` / `#F8FAFC` / `#F4F5F0`)** com blocos estratégicos de **azul cobalto comprometido (`#2457FF` / `#1D4ED8`)** e **azul-marinho obsidiana profundo (`#070B12` / `#0D1320`)** para criar contraste cinematográfico, profundidade óptica no Hero e leitura imediata de preços, escopo e casos reais.

### Verdade Comercial (Imutável em Todas as Seções)
- **Atuação:** Desenvolvimento de **sistemas web sob medida** (cardápio digital, agendamento online 24h, catálogo com painel admin), **landing pages rápidas** (HTML puro ou Next.js), **sites institucionais** e **lojas online**.
- **Pacotes Fechados:**
  1. **LP Essencial (HTML):** `R$ 490` · até 5 dias úteis · até 4 seções · hospedagem gratuita no Netlify/Cloudflare no nome do cliente.
  2. **LP Express 7 Dias (Next.js) — Destaque:** `R$ 790` · até 7 dias úteis · briefing por áudio de 10 min no WhatsApp (copy inclusa) · Pixel Meta + GTM + rastreamento de cliques no WhatsApp · 1º ano `.com.br` · máx. 6 vagas/mês.
  3. **Loja Catálogo / Online:** `R$ 950` (painel admin + carrinho WhatsApp) ou `R$ 1.300` (checkout PIX e cartão direto no site) · 1º ano `.com.br` + Netlify/Cloudflare.
  4. **Institucional ou Sistema Web (Next.js):** `R$ 1.190` · até 10 dias úteis · até 5 páginas ou LP integrada a cardápio digital / agendamento online 24h.
- **Condições & Governança:** Pagamento 50% após aprovação visual + 50% na entrega (ou integral); contrato e Nota Fiscal opcionais; domínio `.com.br` e hospedagem (Netlify/Cloudflare) no CPF/CNPJ do cliente; código-fonte licenciado pela PageMaster em contrato; 30 dias de suporte inclusos sem mensalidade obrigatória (pós-30 dias: ajuste avulso `R$ 149` ou manutenção opcional `R$ 199/mês` sem fidelidade).
- **Prova Social Real Verificada:** 7 projetos reais publicados no ar (`institutoferreirafilippo.com.br`, `isablack.com.br`, `drmarcioirber.com.br`, `carlosalbertoarquitetura.com.br`, `crbuffet.com.br`, `ecapjr.com.br`, `casaprontaudia.com.br`). **Proibido** inventar depoimentos, logos de clientes fictícios ou estatísticas não comprovadas.

---

## 2. Paleta de Cores (Azul & Branco) & Arquitetura de Tokens (`design-system`)

### Regra de Proporção Visual (60-30-10)
- **60–65% Branco & Neutros Frios (Base Azul & Branco):** Branco Puro (`#FFFFFF`), Branco Gelo (`#F8FAFC`) e Papel Mineral (`#F4F5F0`) nas áreas de leitura, soluções, preços, garantias, FAQ e formulário — com respiro editorial amplo.
- **25–30% Azul-Marinho Profundo & Tinta Estrutural:** Azul-Marinho Obsidiana (`#070B12` / `#0D1320`) em molduras cinematográficas (Hero e galeria de portfólio), tinta primária (`#090E1A`) e divisores azul-acinzentados (`#D6DCE6`).
- **10% Azul Cobalto Elétrico & Ação:** Cobalto (`#2457FF` / `#1D4ED8` / `#153CB0`) para foco de marca, CTAs, barra de progresso, destaques tipográficos e fechamento de conversão; Verde WhatsApp acessível (`#15803D` no claro / `#22C55E` + `#042411` no escuro) exclusivamente para a ação de conversa direta.

### Arquitetura em 3 Camadas (Primitive → Semantic → Component)
Alinhada a `assets/design-tokens.json`, `assets/design-tokens.css` e `@theme` no Tailwind v4 (`app/globals.css`). **Nunca usar hex hardcoded em componentes** — sempre consumir tokens semânticos ou de componente.

```css
/* === CAMADA 1: PRIMITIVE TOKENS === */
:root {
  /* Família Azul Cobalto & Royal (Identidade Principal) */
  --primitive-cobalt-50: #EFF6FF;
  --primitive-cobalt-100: #DCE8FF;
  --primitive-cobalt-300: #93C5FD;
  --primitive-cobalt-400: #7CA4FF;
  --primitive-cobalt-500: #2457FF;
  --primitive-cobalt-600: #1D4ED8;
  --primitive-cobalt-700: #153CB0;

  /* Família Branco & Neutros Minerais */
  --primitive-neutral-0: #FFFFFF;
  --primitive-neutral-25: #F8FAFC;
  --primitive-neutral-50: #F4F5F0;
  --primitive-neutral-100: #E9EEF9;
  --primitive-neutral-200: #D6DCE6;
  --primitive-neutral-300: #B8C2D3;
  --primitive-neutral-400: #93A7C6;
  --primitive-neutral-500: #525E75;
  --primitive-neutral-600: #3E485C;
  --primitive-neutral-950: #090E1A;

  /* Família Azul-Marinho Obsidiana (Contraste Cinematográfico) */
  --primitive-navy-700: #273552;
  --primitive-navy-800: #11192A;
  --primitive-navy-900: #0D1320;
  --primitive-navy-950: #070B12;

  /* Ação WhatsApp & Estados Semânticos */
  --primitive-wa-400: #4ADE80;
  --primitive-wa-500: #22C55E;
  --primitive-wa-700: #15803D;
  --primitive-wa-800: #166534;
  --primitive-wa-950: #042411;
  --primitive-error-light: #B91C1C;
  --primitive-error-dark: #F87171;
  --primitive-warning-light: #B45309;
  --primitive-warning-dark: #FBBF24;

  /* Escala de Espaçamento (Base 4px/8px — Densidade Espaçosa Editorial) */
  --space-1: 4px;
  --space-2: 8px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-18: 72px;
  --space-24: 96px;

  /* Raios de Borda */
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 16px;
  --radius-pill: 999px;
}

/* === CAMADA 2: SEMANTIC TOKENS === */
:root {
  --surface-white: var(--primitive-neutral-0);
  --surface-ice: var(--primitive-neutral-25);
  --surface-paper: var(--primitive-neutral-50);
  --surface-cobalt-tint: var(--primitive-cobalt-50);
  --surface-cobalt: var(--primitive-cobalt-600);
  --surface-cobalt-strong: var(--primitive-cobalt-500);
  --surface-cobalt-deep: var(--primitive-cobalt-700);
  --surface-obsidian: var(--primitive-navy-950);
  --surface-obsidian-soft: var(--primitive-navy-900);
  --surface-obsidian-card: var(--primitive-navy-800);

  --ink-primary: var(--primitive-neutral-950);
  --ink-secondary: var(--primitive-neutral-600);
  --ink-tertiary: var(--primitive-neutral-500);
  --ink-brand: var(--primitive-cobalt-600);
  --ink-on-cobalt: var(--primitive-neutral-0);
  --ink-on-cobalt-muted: var(--primitive-cobalt-100);
  --ink-on-dark: var(--primitive-neutral-50);
  --ink-on-dark-muted: #B3C0D4;
  --ink-on-dark-subtle: var(--primitive-neutral-400);
  --ink-on-dark-accent: var(--primitive-cobalt-400);
  --ink-on-dark-link: var(--primitive-cobalt-300);

  --border-light: var(--primitive-neutral-200);
  --border-light-strong: var(--primitive-neutral-300);
  --border-dark: rgba(244, 245, 240, 0.14);
  --border-dark-strong: rgba(244, 245, 240, 0.26);

  --wa-light-bg: var(--primitive-wa-700);
  --wa-light-bg-hover: var(--primitive-wa-800);
  --wa-light-ink: var(--primitive-neutral-0);
  --wa-dark-bg: var(--primitive-wa-500);
  --wa-dark-bg-hover: var(--primitive-wa-400);
  --wa-dark-ink: var(--primitive-wa-950);
}

/* === CAMADA 3: COMPONENT TOKENS === */
:root {
  --btn-primary-bg: var(--surface-cobalt-strong);
  --btn-primary-bg-hover: var(--surface-cobalt);
  --btn-primary-bg-active: var(--surface-cobalt-deep);
  --btn-primary-ink: var(--ink-on-cobalt);
  --btn-radius: var(--radius-pill);
  --btn-min-height: 48px;
  --card-radius: var(--radius-lg);
  --focus-ring-light: 2px solid var(--surface-cobalt-strong);
  --focus-ring-dark: 2px solid var(--ink-on-dark-link);
}
```

### Matriz de Contraste WCAG 2.1 Verificada Matematicamente
Todos os pares abaixo foram verificados via luminância relativa W3C WCAG 2.1 (mínimo **4.5:1 AA** para texto normal, **3.0:1 AA** para texto grande/componentes UI e **7.0:1 AAA** para leitura aprimorada):

| Foreground (Texto/Ícone) | Background (Superfície) | Razão | Nível WCAG 2.1 | Uso Recomendado |
| :--- | :--- | :---: | :---: | :--- |
| `#090E1A` (Ink Primary) | `#FFFFFF` (Pure White) | **19.28:1** | **AAA** | Títulos e texto principal em seções brancas |
| `#090E1A` (Ink Primary) | `#F8FAFC` (Ice White) | **18.42:1** | **AAA** | Títulos em seções gelo / cards técnicos |
| `#090E1A` (Ink Primary) | `#F4F5F0` (Mineral Paper) | **17.59:1** | **AAA** | Títulos em processo, garantias e FAQ |
| `#3E485C` (Ink Secondary) | `#FFFFFF` (Pure White) | **9.19:1** | **AAA** | Parágrafos e descrições em cards brancos |
| `#3E485C` (Ink Secondary) | `#F8FAFC` (Ice White) | **8.78:1** | **AAA** | Corpo de texto em blocos claros |
| `#525E75` (Ink Tertiary) | `#FFFFFF` (Pure White) | **6.53:1** | **AA** | Metadados, legendas e tags mono no claro |
| `#525E75` (Ink Tertiary) | `#F8FAFC` (Ice White) | **6.24:1** | **AA** | Labels técnicos e breadcrumbs |
| `#1D4ED8` (Cobalt Dark) | `#FFFFFF` (Pure White) | **6.70:1** | **AA** | Links, destaques de marca e ícones sobre branco |
| `#1D4ED8` (Cobalt Dark) | `#F8FAFC` (Ice White) | **6.41:1** | **AA** | Links e badges sobre branco gelo |
| `#2457FF` (Cobalt Strong) | `#FFFFFF` (Pure White) | **5.41:1** | **AA** | Palavras de destaque, bordas ativas e selos |
| `#2457FF` (Cobalt Strong) | `#F8FAFC` (Ice White) | **5.17:1** | **AA** | Indicadores ativos sobre branco gelo |
| `#FFFFFF` (Pure White) | `#2457FF` (Cobalt Strong) | **5.41:1** | **AA** | Botão CTA primário e monograma `PM.` |
| `#FFFFFF` (Pure White) | `#1D4ED8` (Cobalt Dark) | **6.70:1** | **AA** | Hover de CTA primário e faixa de conversão |
| `#FFFFFF` (Pure White) | `#153CB0` (Cobalt Deep) | **9.11:1** | **AAA** | Estado active / máximo contraste em azul |
| `#DCE8FF` (Cobalt Tint) | `#1D4ED8` (Cobalt Dark) | **5.43:1** | **AA** | Texto de apoio sobre bloco azul cobalto |
| `#FFFFFF` (Pure White) | `#070B12` (Obsidian Navy) | **19.71:1** | **AAA** | Headlines no Hero e galeria escura |
| `#F4F5F0` (Paper Ink) | `#070B12` (Obsidian Navy) | **17.99:1** | **AAA** | Texto principal sobre superfícies escuras |
| `#B3C0D4` (Muted Dark) | `#070B12` (Obsidian Navy) | **10.70:1** | **AAA** | Subtítulos e parágrafos no Hero |
| `#93C5FD` (Sky Light) | `#070B12` (Obsidian Navy) | **10.93:1** | **AAA** | Domínios mono, focus ring e links no escuro |
| `#7CA4FF` (Cobalt Light) | `#070B12` (Obsidian Navy) | **8.08:1** | **AAA** | Destaque tipográfico no H1 escuro |
| `#FFFFFF` (Pure White) | `#15803D` (WA Light) | **5.02:1** | **AA** | Botão WhatsApp sobre fundos brancos/claros |
| `#042411` (WA Dark Ink) | `#22C55E` (WA Dark) | **7.28:1** | **AAA** | Botão WhatsApp sobre fundos escuros |
| `#B91C1C` (Error Light) | `#FFFFFF` (Pure White) | **6.47:1** | **AA** | Mensagens de erro em formulários claros |
| `#B45309` (Warning Light) | `#FFFFFF` (Pure White) | **5.02:1** | **AA** | Avisos de agenda (máx. 6 vagas/mês) |
| `#F87171` (Error Dark) | `#070B12` (Obsidian Navy) | **7.12:1** | **AAA** | Erros de estado em superfícies escuras |
| `#FBBF24` (Warning Dark) | `#070B12` (Obsidian Navy) | **11.80:1** | **AAA** | Alertas em superfícies escuras |

> **Regras Invioláveis de Contraste:**
> 1. **Nunca** usar texto `#FFFFFF` sobre `#22C55E` (`2.28:1` — reprovado). Usar `#042411` sobre `#22C55E` (`7.28:1 AAA`) no escuro e `#FFFFFF` sobre `#15803D` (`5.02:1 AA`) no claro.
> 2. **Nunca** reutilizar o ciano legado do arquivo descontinuado `public/assets/logo.png` sobre fundo branco (`~2.5:1` — reprovado).
> 3. Todos os estados `:focus-visible` devem exibir anel de foco nítido (`outline-offset: 3px`) sem serem encobertos por header fixo (`scroll-padding-top: 96px`).

---

## 3. Tipografia (`design-system` + `ui-ux-pro-max`)

### Font Stack Self-Hosted (`@fontsource-variable/*` já instalado em `package.json`)
Carregamento 100% local via Next.js (`app/layout.js`), garantindo zero layout shift (CLS = 0) e zero dependência de CDN externa.

```css
--font-display: 'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, -apple-system, sans-serif;
--font-body: 'Manrope Variable', 'Manrope', system-ui, -apple-system, sans-serif;
--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
```

### Escala Tipográfica Fluida

| Nível | Família | Tamanho (Desktop) | Tamanho (Mobile) | Peso | Line Height | Tracking | Regras |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Hero Display (H1)** | Bricolage Grotesque | `clamp(2.35rem, 5.1vw, 4.75rem)` (56–76px) | 36–42px | 800 | `0.97` | `-0.035em` | `text-wrap: balance`; SplitHeading acessível |
| **Section H2** | Bricolage Grotesque | `clamp(2rem, 3.6vw, 3.25rem)` (36–52px) | 28–32px | 700–800 | `1.06` | `-0.03em` | `text-wrap: balance` |
| **Card / Sub H3** | Bricolage Grotesque | `1.375rem–1.75rem` (22–28px) | 20–22px | 700 | `1.20` | `-0.02em` | Sem quebras órfãs |
| **Lead / Subtítulo** | Manrope | `1.125rem–1.25rem` (18–20px) | 16–17px | 500 | `1.60` | `-0.005em` | Medida máx. `58ch` |
| **Body Padrão** | Manrope | `1rem` (16px) | 15–16px | 400–500 | `1.62` | `0` | Medida `48ch–68ch` |
| **UI / Botões / Nav** | Manrope | `0.875rem–0.9375rem` (14–15px) | 14px | 700–800 | `1.10` | `-0.01em` | `white-space: nowrap` em pills |
| **Specs / Preços / Domínios** | JetBrains Mono | `0.75rem–0.875rem` (12–14px) | 12px | 500–600 | `1.40` | `+0.02em` | `font-variant-numeric: tabular-nums` |

### Disciplina Tipográfica
- Usar `JetBrains Mono` **estritamente** para dados reais: domínios (`isablack.com.br`), índices de etapas (`01`, `02`, `03`), preços (`R$ 490`, `R$ 790`, `R$ 950`, `R$ 1.190`, `R$ 1.300`), prazos e tags de arquitetura (`Next.js`, `Cloudflare`, `4G < 1s`).
- Não usar `Bebas Neue` ou `Playfair Display` na homepage.

---

## 4. Tom de Voz & Sistema de Mensagens (`brand`)

### Espectros de Voz
```text
Formal     ←―――――――●――――――――→ Casual       (Direto, humano, postura de engenheiro-dono)
Simples    ←―――●――――――――――――→ Complexo     (Traduz stack técnica em ganho prático)
Sério      ←―――――●――――――――――→ Divertido    (Firme e confiável, zero piada forçada)
Reservado  ←―――――――●――――――――→ Expressivo   (Seguro e concreto, zero hype artificial)
```

### Personalidade da Marca (Somos vs. Não Somos)

| Traço | Somos | Não Somos |
| :--- | :--- | :--- |
| **Direta** | Preço fechado, prazo e entregáveis logo na primeira dobra | "Valor sob consulta", discurso prolixo ou vago |
| **Transparente** | Deixa claro domínio/hospedagem no nome do cliente, licença de código e regra pós-30 dias | Esconde mensalidade ou promete "vendas garantidas" |
| **Artesanal** | Fala em 1ª pessoa ("eu projeto, programo e publico") com limite real de 6 vagas/mês | Finge ser agência gigante com 30 funcionários |
| **Precisa** | Troca adjetivos vazios por fatos: 7 projetos reais, Next.js/HTML, Pixel/GTM, 5–10 dias úteis | Cheio de jargões em inglês ou chavões de marketing |

### Tom por Contexto
- **Hero & Navegação:** Firme, claro, orientado a ação — *"Sistemas web e páginas rápidas que geram contatos no WhatsApp. Preço fechado a partir de R$ 490, sem mensalidade."*
- **Soluções & Pacotes:** Objetivo e comparável — destaca o ganho operacional de cada stack (HTML leve vs. Next.js escalável vs. Painel Admin / Agendamento 24h).
- **Portfólio:** Curatorial e factual — mostra domínio clicável, segmento real e objetivo do sistema entregue.
- **Contato & WhatsApp (`(34) 99977-8403`):** Próximo e resolutivo — *"Mande um áudio de 10 minutos no WhatsApp explicando o que você vende e eu já te indico a arquitetura certa."*

### Termos Proibidos & Reescrita
- **Evitar sempre:** *revolucionário, máquina de vendas, soluções 360º, ecossistema disruptivo, melhor do mercado, valor sob consulta, garantimos X vendas, sem esforço mágico*.
- **Antes:** *"MUITO ALÉM DE SITES. MÁQUINAS DE VENDAS com soluções 360º sob consulta."*
- **Depois:** *"Engenharia web direta com o fundador: sistemas web, lojas e landing pages rápidas em HTML ou Next.js a partir de R$ 490, pagamento 50/50 após prévia e zero mensalidade."*

---

## 5. Arquitetura de Seções & Coreografia GSAP + Motion (`ui-ux-pro-max` + `build-awwwards-quality-sites`)

### Ritmo Visual Azul & Branco (Alternância de Superfícies)
Para entregar impacto de estúdio Awwwards mantendo **azul e branco** como assinatura dominante, a página alterna contraste de forma ritmada: **Obsidiana/Cobalto Óptico (Hero)** → **Branco Puro / Gelo (Sistemas & Processo)** → **Branco Arquitetônico com Cartão Destaque Azul Cobalto (Pacotes)** → **Obsidiana Azul-Marinho (Galeria de Portfólio Real)** → **Branco Gelo / Papel (Garantias & FAQ)** → **Azul Cobalto Sólido `#1D4ED8` (Fechamento de Conversão & Formulário Branco)** → **Obsidiana (Rodapé)**.

| # | Seção (ID) | Superfície | Objetivo & Conteúdo | Coreografia GSAP / Motion (`ui-ux-pro-max`) |
| :-: | :--- | :--- | :--- | :--- |
| **0** | **Header Fixo** (`SiteHeader`) | Translúcido → Azul-Marinho / Branco com borda hairline | Logo SVG `PM. PageMaster`, 5 links (`Sistemas`, `Processo`, `Pacotes`, `Portfólio`, `Contato`), CTA `Simular orçamento` + `WhatsApp`, drawer mobile acessível (`Escape`, `aria-expanded`) e barra de progresso de scroll em `#2457FF`. | `scaleX` na barra de progresso ligada ao scroll (desativada em `prefers-reduced-motion`). |
| **1** | **Hero Cinematográfico** (`#top`) | Azul-Marinho Obsidiana `#070B12` + Refração Azul Cobalto WebGL | Grid assimétrico 2 colunas: à esquerda, H1 em `SplitHeading`, lead direta sobre sistemas web + LPs, 3 CTAs hierarquizados (`Simular orçamento`, `WhatsApp (34) 99977-8403`, `Ver pacotes`) e selo de domínio próprio; à direita, **Palco Interativo (Stage)** alternando a arte arquitetônica (`hero-stage.jpg`) e 3 cases reais ao vivo. Rodapé do Hero com **4 Specs Mono** (`A partir de R$ 490`, `5 a 7 dias úteis`, `Sem mensalidade`, `Máx. 6 vagas/mês`). | `gsap.timeline({ defaults: { ease: 'power4.out' } })`: word-mask stagger (`0.04s`) → reveal copy (`y: 22`) → stage reveal (`scale: 0.975`) → specs stagger (`0.06s`). Tilt 3D aditivo apenas em `(hover: hover) and (pointer: fine)` com reset em `blur`/`pointerleave`. `HeroShaderCanvas` WebGL com DPR ≤ `1.75`, pausa offscreen e fallback estático CSS. |
| **2** | **Sistemas Web & Especialidades** (`#sistemas`) | **Branco Puro `#FFFFFF`** com divisores `#D6DCE6` e acentos `#2457FF` | Apresenta as 4 frentes do desenvolvedor de sistemas web com provas técnicas concretas: (1) **Sistemas Web Sob Medida** (agendamento 24h, cardápios digitais, painéis admin), (2) **Lojas Online & Catálogos** (WhatsApp ou checkout PIX/cartão), (3) **Landing Pages de Performance** (Next.js/HTML, Pixel Meta + GTM), (4) **Sites Institucionais Arquitetônicos**. | ScrollTrigger Standard (`y: 24, stagger: 0.08, start: 'top 85%'`). Micro-interação CSS de borda cobalto e deslocamento ≤ `2px` no hover. |
| **3** | **Processo em 3 Etapas** (`#como-funciona`) | **Branco Gelo `#F8FAFC`** (Ledger editorial numerado) | 3 faixas horizontais estruturadas com índices mono (`01`, `02`, `03`) e linha vertical de progresso em azul cobalto: Dia 1 (áudio de 10 min no WhatsApp) → Dia 2–4 (aprovação da prévia visual e escolha 50/50 ou integral) → Dia 5–7 (domínio `.com.br` + Netlify/Cloudflare no ar). | Scrub controlado na linha de progresso vertical (`ScrollTrigger` com `scrub: 0.6`), revelando cada passo em sequência sem sequestrar o scroll mobile. |
| **4** | **Pacotes & Investimento Transparente** (`#pacotes`) | **Branco Puro `#FFFFFF`** com card em destaque **Azul Cobalto `#1D4ED8`** / borda `#2457FF` | Os 4 pacotes oficiais (`R$ 490`, `R$ 790 ★`, `R$ 950 / R$ 1.300`, `R$ 1.190`) com valores em `JetBrains Mono tabular-nums`, lista clara de entregáveis, botão de seleção que rola suavemente (`Lenis.scrollTo('#contato')`) e pré-seleciona o pacote no formulário. Banner auxiliar levando ao simulador `/monte-seu-site/index.html`. | Stagger em grid (`stagger: 0.08, y: 20`), botão primário com feedback tátil em CSS (`transform`/`background-color`, 180ms). |
| **5** | **Portfólio Real Interativo** (`#portfolio`) | **Azul-Marinho Obsidiana `#070B12`** (contraste para fotografias) | Filtros acessíveis por categoria (`Todos`, `Landing pages`, `B2B & Arquitetura`, `Saúde`, `Gastronomia`, `Varejo & Catálogos`) + grade assimétrica dos **7 projetos reais publicados** (2 destacados maiores + 5 em ritmo modular), cada card exibindo imagem local otimizada, domínio mono clicável e link externo `Abrir ao vivo` + link para `/portfolio`. | `gsap.from` com clip-path/opacity reveal suave por viewport e zoom sutil da imagem (`scale: 1.03`, `transform` puro) no hover. |
| **6** | **Garantias & Engenharia Clara** (`#garantias`) | **Branco Gelo `#F8FAFC`** | 4 blocos objetivos com ícones Solar (`wallet`, `document`, `shield`, `clock`): Pagamento 50/50 após prévia, Contrato e NF opcionais, Domínio `.com.br` + Netlify/Cloudflare no CPF/CNPJ do cliente, e Transparência Pós-30 Dias (`R$ 149` avulso ou `R$ 199/mês` opcional). | Scroll reveal contido (`y: 16, stagger: 0.06`). |
| **7** | **Perguntas Frequentes** (`#faq`) | **Branco Puro `#FFFFFF`** | Acordeão acessível (`<button aria-expanded aria-controls>`) com as 7 objeções reais de clientes (HTML vs. Next.js, Loja WhatsApp vs. PIX/Cartão, pós-30 dias, titularidade do domínio/código, contrato/NF, textos e comparativo com Wix/Linktree). | Transição CSS suave de altura/opacidade sem travar teclado nem leitor de tela. |
| **8** | **Conversão Final & Briefing WhatsApp** (`#contato`) | **Bloco Azul Cobalto `#1D4ED8`** + Cartão de Formulário **Branco `#FFFFFF`** | À esquerda (sobre azul cobalto com texto `#FFFFFF` `6.70:1`): chamada direta, WhatsApp `(34) 99977-8403`, atendimento Uberlândia (MG) e Brasil, selo de resposta rápida. À direita (sobre branco): formulário enxuto (Nome, Empresa/Nicho, Pacote pré-selecionado, Canal de aquisição, Resumo) que gera e abre a mensagem formatada no WhatsApp + link direto para `/monte-seu-site/index.html`. | Validação inline acessível com foco e cores semânticas AA (`#B91C1C` erro, `#15803D` sucesso). |
| **9** | **Rodapé & Ação Flutuante** (`SiteFooter`, `WhatsAppFloat`) | **Azul-Marinho Obsidiana `#070B12`** | Logo horizontal dark SVG, links internos, acesso a `/portfolio` e `/monte-seu-site/index.html`, Instagram `@pagemaster26`, WhatsApp `(34) 99977-8403`, cidade Uberlândia (MG) e aviso de propriedade/licenciamento. Botão flutuante discreto de WhatsApp com contraste AA/AAA. | Sem animações contínuas em loop fora de tela. |

### Contratos Técnicos de Motion, Acessibilidade & Performance
1. **Motor de Scroll Único:** Instalar e inicializar **apenas `Lenis`** (nunca combinar com Locomotive Scroll). Sincronizar via `gsap.ticker`, chamar `ScrollTrigger.refresh()` após `document.fonts.ready` e `load`, e destruir no cleanup.
2. **`prefers-reduced-motion: reduce`:** Quando ativo, **não instanciar Lenis**, **não montar o canvas WebGL Three.js** (exibir pôster CSS estático) e **ignorar animações scrubbed/staggered**, renderizando todos os elementos no estado final legível imediatamente.
3. **SplitHeading Acessível:** Renderizar a frase íntegra em `.sr-only` para leitores de tela e marcar os spans animados com `aria-hidden="true"`. Nunca dividir links (`<a>`) e garantir texto visível mesmo sem JavaScript.
4. **Three.js com Propósito (`HeroShaderCanvas`):** Única responsabilidade: campo óptico de refração azul cobalto atrás do palco do Hero. Limitar `devicePixelRatio` a `Math.min(window.devicePixelRatio, 1.75)`, pausar renderização via `IntersectionObserver` e `document.visibilityState === 'hidden'`, evitar alocações por frame, tratar `webglcontextlost` e executar `dispose()` completo de geometrias, materiais, render targets e renderer.
5. **Ícones Vetoriais Consistentes:** Usar **Solar Linear Icons** (`@iconify-json/solar` via `app/components/SolarIcon.js` com registro offline — zero requisições de rede e zero emojis estruturais).

---

## 6. Inventário Completo de Imagens & Logos Locais (`public/assets/`)

Todos os ativos oficiais da marca e do portfólio foram auditados e consolidados localmente em `public/assets/` (incluindo a cópia dos 5 logotipos vetoriais SVG de `assets/logos/` para `public/assets/logos/` para evitar qualquer link quebrado em produção Next.js).

### 6.1 Logotipos Oficiais (`PM. PageMaster`) — Uso Obrigatório

| Arquivo Local (Rota Web) | Dimensões / ViewBox | Peso | Uso na Interface |
| :--- | :---: | :---: | :--- |
| `/assets/logos/logo_pagemaster-brand_horizontal_20261209_light.svg` | `420×96` (SVG) | 0.9 KB | Header sobre fundo branco/gelo, propostas e seções claras |
| `/assets/logos/logo_pagemaster-brand_horizontal_20261209_dark.svg` | `420×96` (SVG) | 1.0 KB | Header sobre Hero escuro, drawer mobile e rodapé obsidiana |
| `/assets/logos/logo_pagemaster-brand_mark-cobalt_20261209.svg` | `128×128` (SVG) | 0.6 KB | Favicon vetorial, selo compacto mobile, avatar institucional |
| `/assets/logos/logo_pagemaster-brand_monochrome_20261209_white.svg` | `420×96` (SVG) | 0.9 KB | Bloco azul cobalto (`#1D4ED8` / `#2457FF`) e sobre fotos escuras |
| `/assets/logos/logo_pagemaster-brand_monochrome_20261209_dark.svg` | `420×96` (SVG) | 0.9 KB | Marca d'água sutil, documentos P&B e carimbos técnicos |
| `/favicon.png` · `/favicon.ico` | Ícone navegador | — | Metadados `<link rel="icon">` e Apple Touch Icon |

### 6.2 Arte Principal do Hero & OpenGraph

| Arquivo Local (Rota Web) | Dimensões | Aspect Ratio | Peso | Uso, `loading` e Texto Alternativo (`alt`) |
| :--- | :---: | :---: | :---: | :--- |
| `/assets/hero-stage.jpg` | `1344×756` | `16:9` | 428.5 KB | Palco principal do Hero (`priority`, `object-cover center`) e imagem OpenGraph/Twitter. `alt`: *"Composição arquitetônica de painéis de vidro escuro com refração azul cobalto representando a engenharia web da PageMaster"*. |

### 6.3 Fotografias Verificadas do Portfólio Real (7 Projetos no Ar)

| Projeto & Domínio Real | Arquivo Local (Rota Web) | Dimensões | Peso | `object-position` | Texto Alternativo (`alt`) |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Instituto Ferreira Filippo** (`institutoferreirafilippo.com.br`) | `/assets/images/instituto-ferreira-filippo.webp` | `1376×768` | 147.7 KB | `center 45%` | *"Ambiente acolhedor de consultório do projeto Instituto Ferreira Filippo"* |
| **Ecossistema IsaBlack** (`isablack.com.br`) | `/assets/images/isablack.jpg` *(alt. leve: `/assets/projects/isablack.webp` · 61.7 KB)* | `1200×800` | 156.3 KB | `center 50%` | *"Espaço arquitetônico contemporâneo do projeto Ecossistema IsaBlack"* |
| **Dr. Marcio Irber** (`drmarcioirber.com.br`) | `/assets/images/dr-marcio-irber.jpg` *(alt. leve: `/assets/projects/dr-marcio-irber.webp` · 26.8 KB)* | `1200×817` | 126.3 KB | `center 45%` | *"Recepção de clínica médica apresentada na landing page Dr. Marcio Irber"* |
| **Carlos Alberto Arquitetura** (`carlosalbertoarquitetura.com.br`) | `/assets/images/carlos-alberto.jpg` | `1200×800` | 246.4 KB | `center 50%` | *"Fachada residencial contemporânea no portfólio Carlos Alberto Arquitetura"* |
| **CR Buffet** (`crbuffet.com.br`) | `/assets/images/cr-buffet.jpg` | `1200×800` | 160.1 KB | `center 55%` | *"Mesa gastronômica apresentada no site e cardápio online do CR Buffet"* |
| **Ecap Jr** (`ecapjr.com.br`) | `/assets/images/ecap-jr.jpg` | `1200×800` | 157.5 KB | `center 40%` | *"Equipe em notebooks na página institucional da empresa júnior Ecap Jr"* |
| **Casa Pronta Udi** (`casaprontaudia.com.br`) | `/assets/images/casa-pronta-udi.jpg` | `1200×633` | 174.4 KB | `center 55%` | *"Sala planejada em destaque no catálogo interativo Casa Pronta Udi"* |

> **Regra de Carregamento de Mídia:** Aplicar `priority` apenas na imagem ativa do Hero (`/assets/hero-stage.jpg`) e `loading="lazy"` + `sizes` responsivos em toda a galeria de portfólio abaixo da dobra.

### 6.4 Arquivos Legados / Não Utilizar na Nova Interface
Para preservar performance e conformidade WCAG, os seguintes arquivos existentes na pasta do cliente ficam marcados como **descontinuados/não recomendados** para o site principal:
- `/assets/logo.png` (`8624×3881`, `990 KB`) — **Descontinuado:** logo legado em ciano sem o nome completo "PageMaster" e reprovado em contraste sobre branco (`~2.5:1`). Substituído integralmente pelos 5 SVGs em `/assets/logos/`.
- `/assets/fundo.png` (`5040×2835`, `3.2 MB`) — **Não usar:** bitmap excessivamente pesado que prejudicaria LCP no 4G.
- `/assets/img1.png` (`1.65 MB`) e `/assets/img2.png` (`1.66 MB`) — **Reservados apenas para referência/social**, não carregar diretamente no site sem conversão WebP/otimização.
- `/assets/isablack.jpg` — Duplicata na raiz; usar sempre `/assets/images/isablack.jpg` (ou `/assets/projects/isablack.webp`).

---

## 7. Checklist de Verificação Pré-Entrega (Qualidade Awwwards & WCAG AA)
- [ ] Paleta **azul e branco** dominante com zero cores hardcoded fora dos tokens CSS (`DESIGN.md` + `assets/design-tokens.css`).
- [ ] Contraste ≥ `4.5:1` verificado em todos os textos normais e ≥ `3:1` em controles/ícones significativos (inclusive botões WhatsApp).
- [ ] WhatsApp padronizado para `(34) 99977-8403` (`https://wa.me/5534999778403`) em todos os CTAs, formulários e JSON-LD.
- [ ] Apenas **um** motor de smooth scroll (`Lenis`) conectado ao `GSAP ScrollTrigger` e completamente desativado sob `prefers-reduced-motion: reduce`.
- [ ] `HeroShaderCanvas` pausado offscreen/tab oculta, DPR ≤ `1.75`, com fallback CSS estático e `dispose()` completo.
- [ ] Todas as imagens e logos servidos exclusivamente de `/assets/...` (zero URLs externas quebráveis).
- [ ] Build de produção (`npm run build`) sem erros e verificação responsiva (375px mobile + 1440px desktop).
