# Barbearia Life Style

Site institucional e de agendamento da **Barbearia Life Style** (Itaquaquecetuba — SP), construído com foco em performance, acessibilidade e estética industrial em tons escuros e âmbar.

## Stack

- **React 19** + **TypeScript**
- **TanStack Start** + **TanStack Router** (SSR e roteamento baseado em arquivos)
- **Tailwind CSS v4** + **Vite**
- **Cloudflare Workers** (`@cloudflare/vite-plugin` + `wrangler`)
- **Motion** (`motion/react`) e **Lenis** (animações e rolagem suave)
- **Lucide React** (ícones)
- **Vitest** e **ESLint** (testes e lint)

## Páginas

- `/` — Página inicial (hero, prévia de serviços, missão/visão/valores, equipe e horários)
- `/servicos` — Tabela completa de cortes, barba e química
- `/contato` — Canais de agendamento (WhatsApp e Instagram), endereço, horários e mapa

## Pré-requisitos

- Node.js 22+
- npm

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com Vite + Cloudflare Worker local |
| `npm run build` | Gera o build de produção e valida a tipagem (`vite build && tsc --noEmit`) |
| `npm run preview` | Visualiza o build de produção localmente |
| `npm run lint` | Executa o ESLint no projeto |
| `npm run test` | Executa a suíte de testes com Vitest |
| `npm run deploy` | Gera o build e publica no Cloudflare Workers via Wrangler |

## Deploy (Cloudflare Pages)
Link: https://lifestyle-barbershop-site.anderfilhopaulo.workers.dev/

## Estrutura do projeto

```text
├── public/images/          # Imagens otimizadas em WebP
├── src/
│   ├── components/         # Cabeçalho, rodapé, background industrial, intro e reveal
│   ├── data/               # Dados de serviços, barbeiros, horários e endereço
│   ├── routes/             # Rotas do TanStack Router (/, /servicos, /contato)
│   ├── styles/             # Configuração do Tailwind v4 e animações CSS
│   ├── tests/              # Testes unitários (Vitest)
│   └── router.tsx          # Instância do TanStack Router
├── vite.config.ts          # Configuração do Vite, TanStack Start e Cloudflare
└── package.json
```

## Qualidade e acessibilidade

- Suporte completo a `prefers-reduced-motion` (desativa animações, intro e rolagem suave).
- Navegação por teclado, foco visível e textos alternativos em imagens.
- Imagens em WebP com dimensões declaradas e `loading="lazy"` nas seções secundárias.
- Meta tags e Open Graph configurados por rota.
