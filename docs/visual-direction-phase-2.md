# Fase 2 — Direção visual do portfólio

## Tese visual

Um portfólio técnico editorial, backend-first, que apresenta Carlos como alguém capaz de entender uma operação e transformá-la em um sistema web completo. A profundidade vem de superfícies escuras, bordas translúcidas, tipografia forte e interfaces reais — não de efeitos decorativos.

## Identidade atual

### Preservar

| Elemento | Decisão |
| --- | --- |
| Marca | Manter o monograma `CC` e o nome Carlos Cândido. |
| Página | Manter o fundo próximo do preto `#0B0D13`. |
| Superfícies | Manter `#10131B` e `#171B25` para criar profundidade por luminância. |
| Texto | Manter `#F1F4FA`, `#B3BDCC` e `#818B9C` conforme a hierarquia. |
| Acento | Manter o azul elétrico `#7CA2FF` e o azul forte `#405FD6` apenas para ações, foco e sinais técnicos. |
| Tipografia | Manter sans-serif de sistema compatível com Inter e monospace apenas em labels técnicos. |
| Fotografia | Manter o retrato atual de Carlos como elemento humano principal. |
| Profundidade | Manter bordas translúcidas e variação de superfície; evitar glassmorphism e sombras pesadas. |
| Tema claro | Manter como alternativa, reutilizando os tokens já existentes. |

### Evoluir

| Elemento | Mudança proposta |
| --- | --- |
| Hero | Reduzir a altura, deixar a oferta mais específica e colocar contato como ação principal. |
| Projetos | Trocar mockups genéricos por screenshots reais enquadrados como produto. |
| Copy | Sair de frases amplas e explicar sistemas, APIs, integrações e problemas operacionais. |
| Ritmo | Reduzir a quantidade de seções e concentrar a prova técnica nos cases. |
| Movimento | Conteúdo visível no HTML por padrão; animações serão melhoria progressiva e respeitarão `prefers-reduced-motion`. |
| Componentes | Usar menos cards isolados e mais layouts editoriais de problema, solução, papel e evidência. |

## Hero aprovado para prototipação

**Status:** Disponível para projetos e oportunidades

**Headline:** Desenvolvo sistemas web que organizam operações e tiram processos do improviso.

**Descrição:** Construo aplicações full stack, APIs e integrações com foco em .NET, React e bancos relacionais — do entendimento do fluxo à entrega.

**CTA principal:** Vamos conversar sobre seu projeto

**CTA secundário:** Ver projeto em destaque

**Evidência rápida:** C# / ASP.NET Core · React / Next.js · PostgreSQL / SQL Server

## Projeto prototipado — SIGO

**Título:** Gestão de oficina conectada ao histórico de cada veículo.

**Resumo:** Projeto em equipe para centralizar clientes, oficinas, funcionários, veículos, serviços, peças e pedidos em uma aplicação web conectada a uma API REST.

**Problema:** Controles separados dificultam acompanhar o relacionamento entre cliente, veículo, oficina e execução dos serviços.

**Solução verificada:** API em ASP.NET Core 8 com PostgreSQL, autenticação JWT, regras de acesso, integração ViaCEP, relatórios e interface em Next.js.

**Papel de Carlos:** Desenvolvimento backend, regras de negócio, autenticação e integração do frontend com a API.

O protótipo usa a representação visual atual somente para avaliar enquadramento e hierarquia. Na Fase 3 ela deve ser substituída por screenshots reais do SIGO.

## Comportamento do protótipo

- Mobile-first, com CTA em largura total no celular.
- Duas colunas somente quando há espaço suficiente.
- Alvos interativos de pelo menos 44 px.
- Foco visível e HTML semântico.
- Nenhum conteúdo depende de JavaScript para ficar visível.
- Transições discretas e removidas com `prefers-reduced-motion`.
- Sem dependência nova e sem alteração no método de deploy.

## Deploy preservado

O repositório real é `Carlos-Candido/portfolio-carlos` e publica um export estático em `https://carlos-candido.github.io/portfolio-carlos/`. O protótipo continua compatível com esse modelo: não usa SSR em runtime, API Routes ou recursos dependentes de servidor.

## Fora do escopo desta fase

- Não substitui a página inicial atual.
- Não captura screenshots dos projetos.
- Não implementa serviços, tecnologias, sobre, contato completo ou os demais cases.
- Não altera nem publica a branch `main`.
