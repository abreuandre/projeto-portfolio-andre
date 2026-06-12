# Portfólio — André Abreu

Portfólio pessoal bilíngue (PT/EN) de desenvolvedor full-stack, com identidade visual inspirada no site do Lando Norris (tema escuro verde-oliva, accent verde-lima e tipografia condensada com vibe de telemetria de F1).

## Tecnologias

- **Next.js (App Router)** — framework React com renderização no servidor
- **React + TypeScript** — componentes tipados
- **Tailwind CSS v4** — estilização utilitária e tokens de tema
- **shadcn/ui** — base de componentes e design tokens
- **lucide-react** — ícones
- **next/font** — fontes `Oswald` (títulos) + `Geist` / `Geist Mono` (corpo e detalhes)
- **React Context** — toggle bilíngue PT/EN com persistência via `localStorage`

## Como rodar localmente

Requer **Node.js 18+** e **pnpm** (instale com `npm install -g pnpm`, se necessário).

```bash
# 1. Instalar as dependências
pnpm install

# 2. Rodar em modo de desenvolvimento
pnpm dev
```

Abra **http://localhost:3000** no navegador.

> Se preferir, use `npm install` / `npm run dev` no lugar do pnpm.

## Build de produção

```bash
pnpm build
pnpm start
```

## Estrutura do projeto

```
app/
  layout.tsx          # Fontes, metadata e provider de idioma
  page.tsx            # Monta todas as seções
  globals.css         # Tema (cores, tokens, fontes)
components/
  language-provider.tsx  # Contexto do toggle PT/EN
  navbar.tsx
  hero.tsx
  about.tsx
  skills.tsx          # Front-end e back-end
  projects.tsx
  experience.tsx      # Timeline
  contact.tsx
  footer.tsx
  section-heading.tsx # Cabeçalho de seção reutilizável
lib/
  content.ts          # TODO o texto em PT e EN, skills e links sociais
public/
  images/             # Foto profissional e thumbnails dos projetos
```

## Como personalizar

Tudo que é conteúdo fica centralizado em **`lib/content.ts`**:

- **Links reais** — atualize o objeto `socials` (email, LinkedIn, GitHub)
- **Experiências** — edite os itens da timeline (empresa, cargo, datas, descrição)
- **Projetos** — edite títulos, descrições, tecnologias e links

Para trocar a **foto**, substitua o arquivo `public/images/andre-portrait.png`.

## Deploy

Publique na Vercel pelo botão **Publish** no v0, ou conecte o repositório do GitHub e faça o deploy direto na [Vercel](https://vercel.com).
