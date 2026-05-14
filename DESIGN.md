# Pactum Design System

Pactum é uma plataforma de gestão financeira familiar com estética **dourada/areia sobre fundo branco quente**. O design remete a materiais premium — papel creme, ouro envelhecido — transmitindo confiança e sofisticação sem a frieza do azul corporativo tradicional. O acento dourado `#B5882E` é reservado para CTAs primários, marca e destaques; o restante da paleta é areia neutra.

A tipografia usa **Plus Jakarta Sans** em peso 800 (black) para títulos — sinal de energia e modernidade — com corpo em 400/500/600. Lettering negativo em títulos display reforça o caráter fintech premium.

O ritmo de página alterna entre seções branco-quente, faixas areia suave, e blocos terminais escuros com código. O padrão mais característico é o **hero com mockup de celular flutuando com cards de saldo sobrepostos**.

---

## Cores

### Brand & Acento
- **Pactum Gold** (`#B5882E`): O único acento de marca. Todo CTA primário, logotipo, ícone da marca, links de destaque e indicadores ativos.
- **Pactum Gold Active** (`#9A7222`): Estado hover/press — tom mais escuro do dourado.
- **Pactum Gold Light** (`#C9A03E`): Dourado mais claro para texto de acento sobre superfícies escuras e badges.
- **Pactum Gold Tint** (`rgba(181,136,46,0.10)`): Fundo tintado para badges e containers de destaque suave.

### Superfícies
- **Canvas** (`#FDFCF8`): Fundo padrão da página — branco quente, não puro. Evita a frieza do `#FFFFFF`.
- **Surface Soft** (`#F5F0E8`): Faixa alternada suave, cards de feature, navbar mobile.
- **Surface Medium** (`#EDE7D6`): Cards secundários, endpoint rows, inputs.
- **Surface Sand** (`#E3DBCA`): Superfície mais profunda para agrupamentos.
- **Surface Strong** (`#D4CCBA`): Borda/superfície mais densa, separadores visuais.
- **Surface Dark** (`#1A1816`): Header de terminal, fundo de código — contraste total com o tema claro.
- **Surface Code** (`#0F0F12`): Corpo do terminal de código — quase preto.

### Bordas
- **Hairline** (`#E8E1D4`): Divisores padrão 1px sobre superfícies brancas.
- **Hairline Strong** (`#D8CFBF`): Divisor mais visível, bordas de card médio.
- **Border Dark** (`#333333`): Borda do header do terminal escuro.

### Texto
- **Ink** (`#1A1816`): Títulos display, navegação, corpo em destaque — marrom quase preto, mais quente que `#000`.
- **Body** (`#6B6257`): Texto corrido padrão — marrom médio neutro.
- **Muted** (`#9E9285`): Subtítulos, breadcrumbs, texto secundário, labels.
- **On Dark** (`#F5EDD8`): Texto claro sobre overlays escuros (cards ForWho).
- **On Dark Muted** (`#C4B898`): Texto suave sobre overlays escuros.
- **Code Default** (`#F5EED8`): Texto padrão no terminal (cmd, brace).
- **Code URL** (`#C4B898`): URLs e paths no terminal.
- **Code Header** (`#7C9EE8`): Headers HTTP — azul retido do padrão de código.
- **Code Value** (`#C9A03E`): Valores JSON de resposta — dourado da marca.
- **Code Comment** (`#9E9285`): Comentários no terminal.

### Semântica Financeira
- **Positive** (`#B5882E`): Saldo positivo, lucro — usa o dourado da marca.
- **Negative** (`#F87171`): Saldo negativo, perda — vermelho suave (`red-400` do Tailwind).

---

## Tipografia

### Família
**Plus Jakarta Sans** em todos os contextos. Fallback: `system-ui, -apple-system, sans-serif`.

Pesos importados: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold/black).

**Princípio central:** títulos display usam peso **800** (black) — energia e assertividade, diferente da frieza editorial do Coinbase. Corpo em 400/500/600.

### Hierarquia Tipográfica

| Token | Tamanho | Peso | Line Height | Letter Spacing | Uso |
|---|---|---|---|---|---|
| display-mega | 72px (lg: 80px) | 800 | 1.0 | -0.04em | Hero h1 principal |
| display-xl | 56px (lg: 64px) | 800 | 1.0 | -0.03em | Heroes de sub-páginas |
| display-lg | 40px (lg: 48px) | 800 | 1.05 | -0.025em | Cabeçalhos de seção |
| display-md | 32px (lg: 40px) | 800 | 1.08 | -0.02em | Títulos de card grande |
| display-sm | 28px (lg: 32px) | 800 | 1.1 | -0.015em | Subtítulos de seção |
| title-lg | 24px | 700 | 1.2 | -0.01em | Títulos de card |
| title-md | 18px | 700 | 1.3 | 0 | Títulos de componente |
| title-sm | 16px | 600 | 1.3 | 0 | Labels de lista |
| body-lg | 20px | 400 | 1.6 | 0 | Subtítulo do hero |
| body-md | 16px–18px | 400 | 1.6 | 0 | Corpo padrão |
| body-sm | 14px | 400 | 1.5 | 0 | Descrições de card |
| label | 12px | 600 | 1.4 | 0.18em (uppercase) | Tags de seção, badges |
| caption | 12px | 400 | 1.5 | 0 | Rodapé, meta info |
| mono | 13–14px | 400–500 | 1.7 | 0 | Código, paths de API |
| button | 14–16px | 700 | 1.15 | 0 | Texto de CTA |
| nav-link | 14px | 500 | 1.4 | 0 | Itens de navegação |

### Princípios Tipográficos
- "Títulos sempre em peso 800. Transmite confiança e energia — marca distinta no espaço fintech."
- Letter-spacing negativo em display (-0.02em a -0.04em); corpo fica em 0.
- Tags de seção em caps (`text-xs tracking-[3px] uppercase font-semibold`) sempre em `#B5882E`.
- Números financeiros (saldos, preços) em Plus Jakarta Sans 700 com cor semântica.

---

## Layout

### Sistema de Espaçamento
- **Base unit:** 4px
- **Tokens:** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64 · 96 · 128px
- **Padding de seção:** `py-28` (112px) a `py-32` (128px) para faixas editoriais principais.
- **Gap interno de cards:** 16–24px.
- **Gap entre colunas:** 64px (`gap-16`) no grid de duas colunas.

### Grid e Container
- **Largura máxima:** 1200px centrado (`max-w-[1200px] mx-auto px-6`).
- **Hero e showcase:** Grid de 2 colunas (`lg:grid-cols-2`) com itens verticalmente centrados.
- **Feature grid:** 3 colunas (`md:grid-cols-3`) para cards de benefício.
- **Footer:** 4 colunas (`grid-cols-2 md:grid-cols-4`).
- **Seções alternadas (Showcase):** Colunas invertem via `order-2` na linha reversa.

### Filosofia de Espaçamento
"Pacing generoso — espaço em branco é premium. Seções com 96–128px de padding vertical. Cards internos com 32px de padding. Densidade aparece dentro do app, não no marketing."

---

## Elevação e Profundidade

| Nível | Tratamento | Uso |
|---|---|---|
| Flat | Sem sombra, sem borda | 60% das superfícies |
| Hairline | `border border-[#E8E1D4]` | Contorno de cards em fundo branco |
| Soft Shadow | `shadow-xl` (Tailwind padrão) | Cards flutuantes, mockup de celular |
| Deep Shadow | `shadow-2xl` + `0 32px 80px rgba(0,0,0,0.08)` | Mockup principal do hero |
| Glow | `bg-[#B5882E]/06 blur-3xl -inset-8` | Halo dourado atrás do mockup hero |

Padrão mais característico: **mockup de celular com cards de saldo flutuando sobrepostos**, com halo dourado desfocado atrás — sinalizando produto real em uso.

---

## Formas e Border Radius

| Token | Valor | Uso |
|---|---|---|
| xs | 4px | Tags inline |
| sm | 8px | Badges compactos |
| md | 12px | Inputs de formulário |
| lg | 16px | Navbar CTA pill |
| xl | 24px | Cards de feature |
| 2xl | 32px | Cards flutuantes do hero |
| phone | 40–44px | Frame do mockup de celular |
| screen | 32–36px | Tela dentro do mockup |
| pill | 9999px | Tags de seção (`rounded-full`) |
| full | 50% | Ícones circulares, avatar, badge de status |

Filosofia: "Pill para interativos pequenos, `rounded-2xl`/`rounded-3xl` para containers, `rounded-[44px]` para mockup de celular. Zero cantos vivos."

---

## Componentes

### Navegação (Navbar)
**navbar-transparent:** Estado inicial — fundo transparente sobre hero, altura 64px. Logo à esquerda (ícone dourado 28px + wordmark PACTUM em tracking largo), links centrais, CTAs à direita.

**navbar-scrolled:** Fundo `bg-[#FDFCF8]/95` com `backdrop-blur-md` e borda inferior `border-[#E0D9CC]`. Ativado ao passar 60px de scroll.

**navbar-link:** `text-[#6B6257]` padrão, `hover:text-[#1A1816]` no hover, sublinhado dourado `bg-[#B5882E]` que cresce de `w-0` para `w-full` via `group-hover`.

**navbar-cta:** `bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-semibold` — pill `rounded-lg` 44px de altura.

### Botões
**button-primary:** CTA principal. `bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold px-8 py-4 rounded-xl`. Escala `1.04` no hover via Framer Motion.

**button-outline:** Secundário sobre fundo claro. `border border-[#D8CFBF] hover:border-[#B5882E] text-[#1A1816] font-medium px-8 py-4 rounded-xl`.

**button-outline-brand:** Borda dourada com fill no hover. `border border-[#B5882E] text-[#B5882E] hover:bg-[#B5882E] hover:text-[#1A1816] font-bold px-8 py-4 rounded-xl`.

**button-text-link:** Link com ícone de seta. `text-[#B5882E] font-semibold inline-flex gap-1.5 hover:gap-3 transition-all`.

### Hero
**hero-section:** `relative min-h-screen bg-[#FDFCF8] flex items-center overflow-hidden`. Contém HeroMesh (wireframe animado), glow radial dourado suave, e grid de 2 colunas.

**hero-badge:** `inline-flex bg-[#B5882E]/10 border border-[#B5882E]/30 rounded-full px-4 py-2` com ponto pulsante dourado e texto `text-[#C9A03E]`.

**hero-tag:** Tags de plataforma. `text-xs text-[#9E9285] border border-[#E8E1D4] rounded-full px-3 py-1.5`.

**hero-phone-mockup:** Frame `bg-[#1D1D24] rounded-[44px] p-3 border border-[#D4CCBA] shadow-2xl` com tela interna `rounded-[36px] overflow-hidden w-[280px]`. Halo dourado `absolute -inset-8 bg-[#B5882E]/08 rounded-3xl blur-3xl`.

**hero-floating-card:** Cards sobrepostos no mockup. `bg-[#EDE7D6] border border-[#D4CCBA] rounded-2xl p-4 shadow-xl`. Animação de flutuação vertical contínua via Framer Motion (`y: [0, -8, 0]`).

### Showcase (AppShowcase)
**showcase-row:** `grid lg:grid-cols-2 gap-16 items-center`. Linhas alternadas invertem a ordem via `lg:[&>*:first-child]:order-2`.

**showcase-tag:** `text-xs text-[#B5882E] font-semibold tracking-[3px] uppercase mb-4 block`.

**showcase-phone:** Frame com `bg-[#1A1816] rounded-[40px] p-2.5 border border-[#D4CCBA]` e tela `rounded-[32px] w-[260px] lg:w-[300px]`. Hover `scale(1.02) y(-4)` via Framer Motion.

**showcase-check-item:** Lista de features. `flex items-center gap-3 text-[#6B6257] text-sm` com ícone circular `w-5 h-5 rounded-full bg-[#B5882E]/15 border border-[#B5882E]/30`.

### Feature Cards
**feature-card:** `bg-[#F5F0E8] p-8 rounded-2xl cursor-default transition-colors hover:bg-[rgba(181,136,46,0.04)]`. Animação GSAP: `y: 50, opacity: 0` → entrada com stagger.

**feature-icon:** Emoji 32px em `mb-5 block text-2xl`.

### Terminal de Código
**terminal-container:** `rounded-2xl overflow-hidden border border-[#E8E1D4]`.

**terminal-header:** `flex items-center gap-2 px-5 py-3 bg-[#1A1816] border-b border-[#333]`. Contém 3 círculos macOS (`#FF5F57`, `#FFBD2E`, `#28CA41`) e label `text-[#9E9285] text-xs font-mono`.

**terminal-body:** `bg-[#0F0F12] p-6`. Texto `font-mono text-sm leading-[1.7]` com cores por tipo (ver seção Cores → Código).

### Endpoint Rows
**endpoint-row:** `flex items-center gap-4 bg-[#EDE7D6] border border-[#E8E1D4] rounded-xl px-5 py-3.5 cursor-default`. Hover `x: 4` via Framer Motion.

**method-badge-get:** `bg-[#B5882E]/15 text-[#B5882E] font-mono text-xs font-bold px-2.5 py-1 rounded-lg`.

**method-badge-post:** `bg-[#7C9EE8]/15 text-[#7C9EE8] font-mono text-xs font-bold px-2.5 py-1 rounded-lg`.

### ForWho Cards (Cards com Imagem)
**forwho-card:** `relative bg-[#F5F0E8] border border-[#D4CCBA] rounded-2xl overflow-hidden h-[440px] flex flex-col`. Contém imagem com `object-cover object-top` e overlay gradiente escuro.

**forwho-overlay:** `linear-gradient(180deg, rgba(17,17,17,0) 0%, rgba(17,17,17,0.95) 100%)` sobre a imagem. Fundo do conteúdo: `bg-[rgba(17,17,17,0.85)]`.

**forwho-content-text:** Texto dentro do overlay escuro usa `text-[#F5EDD8]` (título) e `text-[#C4B898]` (items) — não usar cores escuras sobre overlay dark.

### CTA Final Cards
**cta-card-user:** `bg-[#F5F0E8] border border-[#D4CCBA] rounded-2xl p-8`. Ícone em `w-10 h-10 rounded-xl bg-[#B5882E]/15 border border-[#B5882E]/25`.

**cta-card-dev:** `bg-[#EDF5F0] border border-[#B5882E]/25 rounded-2xl p-8`. Variante com tint suave de marca para o card de desenvolvedor.

### Navbar — Seção de Tag
**section-tag:** Padrão de introdução de seção usado em toda a homepage. `text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4`. Sempre em dourado, sempre uppercase com letter-spacing generoso.

### Footer
**footer:** `bg-[#FDFCF8] border-t border-[#E8E1D4]`. Grid `grid-cols-2 md:grid-cols-4 gap-10`.

**footer-link:** `text-[#9E9285] hover:text-[#1A1816] text-sm transition-colors`.

**footer-brand:** Logo + wordmark idêntico à navbar.

**footer-legal:** `text-[#9E9285] text-xs` para copyright e links de privacidade.

---

## Animações

### Padrões GSAP (ScrollTrigger)
Toda animação de scroll usa `import('gsap')` dinâmico dentro de `useEffect` com flag `killed` para cleanup.

| Elemento | Estado inicial | Animação | Duração | Ease |
|---|---|---|---|---|
| Header de seção | `opacity:0, y:40` | `opacity:1, y:0` | 0.8s | `power3.out` |
| Cards em grid | `opacity:0, y:50` | `opacity:1, y:0` com stagger | 0.6s | `power2.out` |
| Texto showcase | `opacity:0, x:±40` | `opacity:1, x:0` | 0.8s | `power3.out` |
| Phone showcase | `opacity:0, x:∓40` | `opacity:1, x:0` | 0.9s | `power2.out` |
| Diff items | `opacity:0, x:-30` | `opacity:1, x:0` com stagger 0.1s | 0.6s | `power2.out` |
| Terminal lines | `opacity:0, x:-12` | `opacity:1, x:0` com stagger 0.07s | 0.35s | `power2.out` |

**Regra:** nunca use classes Tailwind `opacity-0` em elementos que o GSAP vai animar — use `gsap.set()` para o estado inicial.

### Padrões Framer Motion
- **Hover de cards:** `whileHover={{ scale: 1.02, y: -4 }}` + `transition spring stiffness:200 damping:20`
- **Hover de botões:** `whileHover={{ scale: 1.04 }}` + `whileTap={{ scale: 0.97 }}`
- **Cards flutuantes hero:** `animate={{ y: [0, -8, 0] }}` + `transition duration:3.5 repeat:Infinity easeInOut`
- **Scroll reveal genérico (sub-páginas):** `variants fadeUp: hidden:{opacity:0,y:30} → show:{opacity:1,y:0 duration:0.6}`
- **Palavra rotativa hero:** `AnimatePresence mode="wait" initial={false}` + `y:'100%'→'0%'→'-100%'`

---

## Wires do Hero Mesh (Three.js)

Fundo animado do hero — malha wireframe dourada suave sobre fundo branco.

- **Cor:** `#C0A060` (dourado-arenoso)
- **Opacidade:** `0.18` — muito sutil, não compete com o conteúdo
- **Geometria:** `planeGeometry [22, 22, 56, 56]` com rotação `[-0.55, 0, 0.05]`
- **Animação:** onda senoidal acumulando delta via `useRef` (não `THREE.Clock`)

---

## Guia de Do's e Don'ts

### Do
- Reserve `#B5882E` para CTAs primários, marca e um ou dois acentos por seção.
- Use `rounded-full` para todos os badges/tags de seção.
- Use `rounded-xl` (12px) para botões e `rounded-2xl` para cards.
- Use `rounded-[44px]` para o frame do mockup de celular.
- Mantenha títulos em peso 800 — é a voz da marca.
- Sempre use `text-[#F5EDD8]` e `text-[#C4B898]` para texto sobre overlays escuros.
- Mantenha terminais de código com fundo escuro `#0F0F12` mesmo no tema claro — o contraste é intencional.
- Use `section-tag` dourado uppercase antes de cada título de seção.
- Animações de scroll via GSAP `gsap.set()` + `gsap.to()` com `ScrollTrigger`.

### Don't
- Não use `#FFFFFF` puro como fundo — use `#FDFCF8` (branco quente).
- Não use `text-white` em texto sobre fundo claro — use `text-[#1A1816]`.
- Não misture verde `#3D9E6E` com o dourado — o tema é totalmente dourado/areia.
- Não use texto escuro (`text-[#1A1816]`, `text-[#6B6257]`) sobre overlays escuros em cards de imagem.
- Não adicione sombras extras além do sistema de elevação definido.
- Não use `opacity-0` via Tailwind em elementos animados pelo GSAP.
- Não use peso < 700 em títulos display.
- Não use `border-radius: 0` em nenhum elemento interativo.

---

## Comportamento Responsivo

### Breakpoints

| Nome | Largura | Mudanças principais |
|---|---|---|
| Mobile | < 768px | Hero grid 1 coluna; mockup de celular oculto (`hidden lg:flex`); nav hamburger; showcase empilhado; feature grid 1 coluna |
| Tablet | 768–1024px | Feature grid 2 colunas; showcase ainda empilhado; nav desktop já ativo (md:) |
| Desktop | 1024–1200px | Grid 2 colunas completo; mockup hero visível; showcase lado a lado |
| Wide | > 1200px | Conteúdo limitado a 1200px; padding lateral px-6 |

### Alvos de toque
- CTA primário: 52px altura (py-4 + texto = acima de 44px WCAG)
- Navbar CTA: 40px (py-2.5)
- Hamburger mobile: área de tap 40×40px mínimo

---

## Guia de Iteração para o Agente

1. Sempre use `#B5882E` para qualquer novo elemento de acento ou destaque.
2. Novos botões primários: `bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold rounded-xl`.
3. Novas seções: comece com `section-tag` dourado uppercase + título `font-black text-[#1A1816]` + subtítulo `text-[#6B6257]`.
4. Novos cards: `bg-[#F5F0E8] border border-[#E8E1D4] rounded-2xl`.
5. Novos terminais: header `bg-[#1A1816]` + body `bg-[#0F0F12]`.
6. Texto sobre overlay escuro de imagem: `text-[#F5EDD8]` para título, `text-[#C4B898]` para corpo.
7. Animações de entrada: GSAP + ScrollTrigger no padrão `gsap.set()` → `gsap.to()` com `killed` flag.
8. Framer Motion apenas para micro-interações (hover, tap, floating cards).
9. Nunca use `opacity-0` Tailwind em elementos que o GSAP anima.
10. Fundo sempre `#FDFCF8` — nunca `bg-white` ou `bg-black`.
