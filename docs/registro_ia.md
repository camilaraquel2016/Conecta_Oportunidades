# Registro de uso de IA

Registro das ferramentas de IA usadas no projeto, em quais tarefas, limitações observadas e decisões revisadas pela equipe.

## Ferramentas utilizadas

| Ferramenta | Modelo | Uso principal |
|---|---|---|
| Claude (Anthropic) | Claude Opus 5.5 | Apoio no planejamento, na arquitetura e na documentação |

## Registro por tarefa

| Data | Tarefa | Apoio da IA | Decisão e revisão da equipe | Verificação |
|---|---|---|---|---|
| 27/11/2026 | Escopo e regras de negócio | Sugestões de fluxo principal e regras de negócio | A equipe definiu a ideia do sistema, os perfis de usuário e o escopo final | Revisão manual |
| 27/11/2026 | Arquitetura e tecnologias | Comparação entre alternativas (camadas, autenticação, banco, hospedagem) | A equipe escolheu TypeScript, arquitetura em camadas e autenticação própria | Análise das vantagens e limitações de cada opção |
| 28/11/2026 | Back-end: servidor, banco e listagem | Geração do código inicial das camadas (routes, controllers, services, repositories) e dos testes | A equipe decidiu manter a validação do tipo no service e os testes ao lado do service | Testes com Vitest e chamadas manuais às rotas |
| 28–29/11/2026 | Cadastro, login e CRUD de oportunidades | Geração do código com bcrypt, JWT e das regras RN01–RN09 | A equipe revisou as regras, ajustou nomes (ex.: "publicador da oportunidade") e removeu campos desnecessários | Testes automatizados por regra e prints em `docs/evidencias` |
| 01/12/2026 | Área de atuação (RN11) | Lista de áreas, migração do banco e testes | A ideia da área veio da equipe; a equipe definiu as 16 áreas e a opção "Outras áreas" | 48 testes passando e revisão da especificação |
| 01/12/2026 | Front-end | Propostas de layout e geração das telas em React | A equipe recusou várias propostas visuais e escolheu o layout final (cores, cartões, filtros e versão para celular) | Teste manual no navegador, no computador e no celular |
| 01/12/2026 | Dados de demonstração (seed) | Geração de publicadores e oportunidades fictícias de Teresina | A equipe pediu mais variedade de áreas e bairros e removeu itens que não queria | Execução do seed no banco e conferência na vitrine |
| 02/12/2026 | Docker e README | Dockerfiles, Nginx e instruções de execução | A equipe simplificou o README para duas formas de rodar (com e sem Docker) | Projeto executado com `docker compose up --build` |
| 04/12/2026 | Filtro por modalidade na vitrine (RN10) | Filtro `?modalidade=` em `GET /oportunidades` (controller, service, repositórios), testes e atualização da RN10/CA11 na especificação | _A preencher pela equipe após revisão_ | `tsc --noEmit` sem erros e 52 testes passando (`npm test`) |

## Limitações observadas

- A IA não executou o Docker no próprio ambiente; a equipe precisou testar e validar no computador.
- O primeiro comando sugerido pela IA para carregar o seed no PowerShell corrompeu os acentos; a equipe identificou o problema e o comando foi trocado por `docker cp` + `psql -f`.
- Parte do código gerado tinha pequenos erros visuais (ex.: espaço duplo no botão "Publicar oportunidade"), encontrados pela equipe ao testar no navegador.
- Várias propostas visuais da IA foram consideradas genéricas ou inadequadas e recusadas pela equipe.
- Todo código gerado foi revisado pela equipe antes do commit.