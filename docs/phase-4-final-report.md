# Fase 4 — Revisão final do portfólio

## Resultado

O portfólio foi reformulado como uma página profissional e comercial para desenvolvimento de sistemas web. A implementação permanece compatível com o export estático e com o caminho público `/portfolio-carlos` usado pelo GitHub Pages.

O trabalho foi mantido na branch `codex/phase-2-visual-prototype`. Nenhuma alteração foi mesclada na `main` e nenhum deploy foi executado nesta fase.

## Principais alterações realizadas

- Hero reescrito para apresentar problema, entrega e contato em poucos segundos.
- CTAs reais para WhatsApp, projetos, currículo, GitHub e LinkedIn.
- Serviços agrupados em sistemas web/SaaS, APIs/integrações e automação/evolução.
- Projetos apresentados como cases de problema, solução, papel, arquitetura, módulos e evidência visual.
- Cases completos e rotas estáticas para SIGO, Civitas e FlowZap.
- Tecnologias organizadas por backend, frontend, banco de dados e infraestrutura/ferramentas.
- Seções de formação, sobre, contato e rodapé revisadas.
- Metadados de SEO, Open Graph, Twitter, JSON-LD, sitemap, robots e favicon.
- Tema claro/escuro persistente, menu mobile acessível e animações compatíveis com `prefers-reduced-motion`.
- Skip link para o conteúdo principal, navegação semântica no rodapé e menu fechado removido da árvore assistiva.
- Correção do espaço excessivo do layout antigo e da sobreposição entre o card de arquitetura e a legenda do retrato.

## Projetos escolhidos

### SIGO — case principal

Sistema de gestão de oficinas que conecta clientes, oficinas, funcionários, veículos, serviços, peças e pedidos. É a principal prova de backend, regras de negócio, autenticação JWT, PostgreSQL, integração ViaCEP, relatórios e integração entre API e frontend.

Links usados:

- Backend: `PI-SIGO/SIGO-BackEnd`.
- Frontend correto: `Carlos-Candido/teste-sigo-front`.

### Civitas — segundo case principal

ERP de gestão pública municipal para despesas, orçamentos, instituições, fornecedores, documentos e fluxos. Demonstra outro domínio de negócio, relacionamentos mais amplos, validações, paginação, auditoria e participação em uma API ASP.NET Core com frontend Next.js.

### FlowZap — projeto complementar

Projeto autoral de CRM conversacional com atendimento, contatos, agenda, templates e automações. Foi incluído com a aprovação de exibir o produto mesmo mantendo o repositório privado. Complementa SIGO e Civitas com produto SaaS, CQRS, SignalR, Clean Architecture e uma interface de produto mais comercial.

Foram escolhidos três projetos fortes em vez de adicionar um quarto case redundante ou pouco comprovado.

## Projetos não usados e motivo

Os projetos abaixo não foram removidos do GitHub; apenas ficaram fora da vitrine principal.

- `Angular-CRUD`, `angular-supabase-crud`, `CRUD-N-N`, `Minimal-API` e `StudentManager.WebAPI`: escopo reduzido ou CRUD básico, com prova técnica já coberta de forma mais completa por SIGO e Civitas.
- Desafios e resoluções da DIO: úteis como estudo, mas com baixo poder de diferenciação comercial.
- `Portfolio`, `Projeto-Figma`, `Plataforma-EAD` e `Projeto-Pizza-Boer`: trabalhos mais antigos ou predominantemente de interface, com evidência técnica e acabamento inferiores aos cases escolhidos.
- `Entrega-Continua-DevOps`: mostra uma competência complementar, mas não possui uma narrativa visual e de produto tão forte quanto os três cases finais.
- Repositórios de curso, aulas e exercícios de Git/C: não representam sistemas completos nem fortalecem o posicionamento full stack atual.

## Screenshots adicionadas

Todas as imagens de projeto foram convertidas para WebP, armazenadas em pastas descritivas e declaradas com dimensões explícitas.

### SIGO

- `public/projects/sigo/sigo-dashboard.webp`
- `public/projects/sigo/sigo-veiculos.webp`
- `public/projects/sigo/sigo-area-cliente.webp`

### Civitas

- `public/projects/civitas/civitas-dashboard.webp`
- `public/projects/civitas/civitas-despesas.webp`
- `public/projects/civitas/civitas-instituicoes.webp`

### FlowZap

- `public/projects/flowzap/flowzap-dashboard.webp`
- `public/projects/flowzap/flowzap-conversas.webp`
- `public/projects/flowzap/flowzap-automacoes.webp`

## Pontos fortes encontrados

### SIGO

- Domínio operacional concreto e fácil de explicar comercialmente.
- Vários módulos relacionados, em vez de entidades isoladas.
- API ASP.NET Core 8, Entity Framework Core e PostgreSQL.
- Autenticação JWT e regras de acesso.
- Separação entre controllers, services, repositories, DTOs, models e persistência.
- Integração ViaCEP e relatórios.
- Participação de Carlos comprovada no backend, nas regras de negócio, na autenticação e na integração com o frontend.

### Civitas

- Domínio diferente e com maior complexidade relacional.
- Fluxo de orçamento e despesas apresentado com rastreabilidade.
- API ASP.NET Core 9 com PostgreSQL, JWT, paginação e auditoria.
- Validações de fornecedor, despesa e secretaria.
- Refatoração de rotas e participação no backend claramente delimitadas.
- Interface com dashboard, filtros e telas de gestão que gera boa evidência visual.

## Lacunas identificadas

- Ainda não há demos públicas funcionais dos cases; a comprovação depende das screenshots e dos repositórios disponíveis.
- SIGO e Civitas são projetos em equipe. O texto delimita o papel de Carlos, mas uma descrição futura de decisões técnicas específicas pode tornar a autoria ainda mais evidente.
- FlowZap cobre SaaS, automação e tempo real, porém o repositório é privado; isso reduz a capacidade de avaliação externa do código.
- Não há um case público focado principalmente em integração externa, webhooks, filas, observabilidade e operação em produção.
- Não existem resultados de uso real ou métricas verificadas. Nenhuma métrica foi inventada para compensar essa ausência.

## Vale criar um projeto novo?

Não é necessário criar outro projeto agora. Os três cases já cobrem gestão operacional, gestão pública e CRM/SaaS conversacional sem repetir a mesma narrativa.

Como evolução futura, vale considerar apenas um projeto público e pequeno em escopo, mas profundo em integração: processamento assíncrono de webhooks com fila, idempotência, retries, observabilidade e dashboard operacional em .NET. A justificativa seria cobrir a lacuna técnica de integrações e operação; não preencher quantidade no portfólio.

Antes disso, publicar demos controladas ou documentação arquitetural dos cases atuais tende a gerar mais valor do que iniciar outro sistema.

## Validação técnica

| Verificação | Resultado |
| --- | --- |
| TypeScript | `npm run typecheck` aprovado |
| ESLint | `npm run lint` aprovado, sem avisos |
| Testes | 7 arquivos e 20 testes aprovados |
| Build GitHub Pages | 11 páginas estáticas geradas |
| Rotas | Home, três cases e currículo retornaram HTTP 200 |
| Responsividade | 390, 768, 1280 e 1440 px sem overflow horizontal |
| Navegador | Home, menu, temas, contatos e três cases revisados |
| Console | Sem erros confirmados |
| Acessibilidade automatizada | Zero violações axe-core na home e no case SIGO |
| Contraste manual | Menor razão verificada nos tokens sinalizados: 4,76:1 no tema claro e 5,16:1 no escuro |

O axe-core deixou o contraste de alguns textos sobre superfícies translúcidas como revisão manual. A verificação dos tokens efetivamente usados confirmou contraste mínimo de 4,5:1 para texto normal nos dois temas.

Métricas locais, sem throttling e sem valor de garantia para produção: TTFB de 1,1 ms, FCP/LCP de 200 ms e CLS 0. O resultado real do GitHub Pages deve ser acompanhado após a publicação.

## Critério final

| Pergunta | Conclusão |
| --- | --- |
| Fica claro o que Carlos desenvolve? | Sim: sistemas web, APIs e integrações para organizar operações. |
| Existe CTA de contato? | Sim: WhatsApp aparece no hero e ao longo da página. |
| SIGO e Civitas parecem sistemas reais? | Sim, com problema, módulos, papel e screenshots reais. |
| As screenshots comprovam os projetos? | Sim, com nove capturas distribuídas entre os três cases. |
| Cada projeto demonstra competência relevante? | Sim, e os domínios não são redundantes. |
| Há projeto fraco na vitrine? | Não. Os exercícios e CRUDs básicos foram omitidos. |
| As tecnologias estão organizadas? | Sim, por área de atuação. |
| Parece uma página profissional? | Sim, com posicionamento comercial e cases em vez de currículo visual. |
| Passa confiança para iniciar uma conversa comercial? | Sim, dentro das evidências disponíveis e sem promessas ou métricas inventadas. |

## Publicação

O workflow existente continua sendo o único caminho de deploy: push/merge na `main` aciona o GitHub Pages. A decisão de mesclar e publicar permanece com o proprietário do repositório.
