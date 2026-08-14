# Portfólio — Carlos Cândido

Portfólio pessoal construído com Next.js 14, TypeScript estrito, Tailwind CSS, Framer Motion e Lucide Icons. A home apresenta a trajetória, stack, projetos e áreas de estudo; SIGO, Hospix e Civitas possuem case studies próprios e mockups em HTML/CSS.

## Executar localmente

```bash
npm install
npm run dev
```

Validações disponíveis:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Conteúdo configurável

- Identidade, formação, trajetória, tecnologias, contatos e automações: `src/data/profile.ts`
- Projetos e case studies: `src/data/projects.ts`
- URL pública para metadata, canonical, sitemap e robots: copie `.env.example` para `.env.local` e defina `NEXT_PUBLIC_SITE_URL`

Os valores `TODO_REPLACE_*` são intencionais. Enquanto não forem substituídos, os respectivos links aparecem desabilitados e não levam o visitante a endereços inventados.

## Assets pessoais

- Foto profissional: `public/profile/carlos-candido.jpg`
- Currículo: `public/documents/curriculo-carlos-candido.pdf`

O retrato possui fallback neutro. O botão de currículo só é habilitado quando o
PDF existe no caminho esperado.

## GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` valida os testes, exporta o site
estático com o `basePath` do repositório e publica o conteúdo de `out/` no Pages.
Cada push na branch `main` dispara uma nova publicação.

## Design e acessibilidade

O sistema visual está documentado em `DESIGN.md`. A interface oferece tema escuro padrão e tema claro, navegação por teclado, foco visível, alvos de toque, landmarks semânticos e motion reduzido via `prefers-reduced-motion`.
