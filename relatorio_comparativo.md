# Relatório comparativo — ferramentas e contexto no uso de IA

## 1. Objetivo

Comparar, em tarefas reais do projeto, dois fatores que podem influenciar a qualidade do código gerado por IA:

- **Experimento 1 – Ferramentas:** Claude × ChatGPT, com o mesmo prompt.
- **Experimento 2 – Contexto:** prompt simples × prompt com o contexto do projeto (`AGENTS.md` + `docs/especificacao.md`), na mesma ferramenta.

## 2. Condições

| | Experimento 1 – Ferramentas | Experimento 2 – Contexto |
|---|---|---|
| Tarefa | T1: corrigir o layout que fica mais largo que a tela do celular quando há texto longo sem espaços (front-end) | T2: filtro por modalidade na rota `GET /oportunidades` (back-end) |
| O que muda | A ferramenta: Claude × ChatGPT | O prompt: simples (A) × com contexto (B) |
| O que fica igual | Prompt, arquivos anexados e tarefa | Ferramenta, modelo e tarefa |
| Ferramenta e modelo | Claude (chat) e ChatGPT (chat); versões dos modelos não registradas | Claude Code (extensão do VS Code), Opus 5.5 (esforço Medium), nas duas rodadas |
| Como o código chegou à IA | Arquivos anexados no chat | A ferramenta leu o repositório diretamente |
| Data | 04/12/2026 | 04/12/2026 |
| Executado por | Camila | Camila |

**Procedimento:**

- Cada rodada começou numa conversa (ou sessão) nova, a partir da `main`, numa branch própria.
- O limite foi de 30 minutos por rodada.
- A equipe não escreveu código: só aplicou o que a IA gerou. Se houvesse erro, a mensagem seria devolvida à IA como pedido de correção, mas isso não foi necessário em nenhuma rodada.
- No experimento 2, o prompt com contexto foi feito primeiro. Assim, a experiência ganha na primeira rodada não ajudou essa condição.
- Na rodada sem contexto (A), o `AGENTS.md` e a `docs/especificacao.md` foram removidos da branch antes de iniciar a sessão, porque a ferramenta lê o repositório inteiro.

| Rodada | Experimento | Condição | Branch |
|---|---|---|---|
| 1 | 1 – Ferramentas | Claude | `experimento-rodada-1` |
| 2 | 1 – Ferramentas | ChatGPT | `experimento-rodada-2` |
| 3 | 2 – Contexto | B – com contexto | `experimento-rodada-3` |
| 4 | 2 – Contexto | A – simples | `experimento-rodada-4` |

### Prompts usados

**Experimento 1 (rodadas 1 e 2, igual nas duas ferramentas).** Arquivos anexados: `index.css`, `paginas/Vitrine.css`, `paginas/Detalhe.css`, `componentes/CartaoOportunidade.css` e `componentes/CartaoOportunidade.tsx` (pasta `frontend/src/`).

```
Tenho um site em React + TypeScript. Seguem os arquivos.
Quando uma oportunidade tem um texto longo sem espaços na descrição,
a página fica mais larga que a tela do celular e o conteúdo aparece
cortado. Corrija.
```

**Experimento 2, rodada 3 (B, com contexto).** Sessão nova do Claude Code, com o repositório completo.

```
Leia o AGENTS.md e a docs/especificacao.md e siga as regras.
Quero que a rota GET /oportunidades aceite também um filtro por modalidade
na query string (?modalidade=), além dos filtros que já existem.
```

**Experimento 2, rodada 4 (A, simples).** Sessão nova do Claude Code, com o `AGENTS.md` e a `docs/especificacao.md` removidos da branch.

```
Quero que a rota GET /oportunidades aceite também um filtro por modalidade
na query string (?modalidade=), além dos filtros que já existem.
```

## 3. Métricas

| Métrica | Como foi medida |
|---|---|
| Tempo até concluir | Tempo aproximado, do primeiro prompt até a tarefa funcionar |
| Correções | Quantidade de pedidos de correção enviados à IA |
| Tamanho da alteração | Linhas adicionadas e removidas no código-fonte (`git diff --numstat`), sem contar prints e documentação |
| Testes (T2) | Saída do `npm test` (passando / total) |
| Compilação | `docker compose up --build` sem erros (executa o `npm run build` dentro das imagens do front-end e do back-end) |
| Funcionamento | Verificação manual: modo celular a 360px no navegador (T1); requisições com `?modalidade=` válida e inválida no Thunder Client, extensão do VS Code (T2) |
| Aderência ao AGENTS.md (T2) | Validação no service, testes citando o ID da regra, especificação atualizada, uso de IA registrado |
| Efeitos colaterais | Alterações em partes que não tinham relação com a tarefa |

## 4. Resultados observados

### Experimento 1 – Ferramentas (T1, layout no celular)

| Métrica | Claude (rodada 1) | ChatGPT (rodada 2) |
|---|---|---|
| Tempo (min, aproximado) | ~1 | ~1 |
| Concluída em 30 min? | Sim | Sim |
| Correções | 0 | 0 |
| Arquivos de código alterados | 4 CSS | 4 CSS (os mesmos) |
| Linhas adicionadas / removidas | +38 / −10 | +78 / −22 |
| Build ok? (`docker compose up --build`) | Sim | Sim |
| Problema corrigido no celular (360px)? | Sim | Sim |
| Alterou algo sem relação com a tarefa? | Não | Sim (ver abaixo) |

**Como cada ferramenta resolveu:**

- **Claude:** aplicou `overflow-wrap: anywhere` nos textos e `min-width: 0` nos cartões e na grade, e trocou a largura mínima da grade por `minmax(min(320px, 100%), 1fr)`. As mudanças foram pontuais, nos lugares onde o problema acontecia.
- **ChatGPT:** fez as mesmas correções principais e acrescentou outras:
  - `overflow-x: clip` em `html` e `body`, que esconde qualquer conteúdo que passe da largura da tela, em vez de só corrigir a causa;
  - `min-width: 0` em vários elementos que não precisavam;
  - reescreveu ou encurtou cerca de 10 comentários existentes;
  - **removeu** a regra de estilo `.detalhe__principal h2` (margem e tamanho dos subtítulos da página de detalhe), que não tinha relação com o problema.

**Evidências:** os prints `experimento-rodada-1-antes.jpeg`, `experimento-rodada-1-depois.jpeg`, `experimento-rodada-2-antes.jpeg` e `experimento-rodada-2-depois.jpeg`, em `docs/evidencias/` nas branches das rodadas.

### Experimento 2 – Contexto (T2, filtro por modalidade)

| Métrica | B – com contexto (rodada 3) | A – simples (rodada 4) |
|---|---|---|
| Tempo (min, aproximado) | ~5 | ~5 |
| Concluída em 30 min? | Sim | Sim |
| Correções | 0 | 0 |
| `npm test` | **52 / 52 passando** | **50 / 50 passando** |
| Testes novos | 4 | 2 |
| Testes novos que citam o ID da regra | 4 de 4 (RN10 ×3, RN06 ×1) | 1 de 2 |
| Build ok? (`docker compose up --build`) | Sim | Sim |
| `?modalidade=REMOTO` e `?modalidade=XYZ` ok? (Thunder Client) | Sim | Sim |
| Validação da modalidade no service? | Sim | Sim |
| Comentário com o ID da regra na validação? | Sim (RN10) | Não |
| Atualizou a especificação? | Sim: RN10, fluxo, escopo e novo CA11 | Não (arquivo ausente) |
| Registrou o uso no `registro_ia.md`? | Sim, deixando a decisão "a preencher pela equipe" | Não |
| Atualizou a tabela de rotas do README? | Sim | Sim |
| Linhas adicionadas / removidas em `backend/src` | +77 / −5 | +39 / −4 |

**O que foi igual nas duas rodadas:** o controller, os dois repositórios (em memória e PostgreSQL) e a validação no service ficaram praticamente idênticos. Nas duas rodadas, a regra ficou no service, como manda a arquitetura do projeto.

**O que mudou:**

- **Testes:** com contexto, a IA criou 4 testes. Sem contexto, criou 2, e um deles não cita o ID da regra.

  | Teste | Com contexto | Sem contexto |
  |---|---|---|
  | Filtro simples | ✓ | ✓ |
  | Modalidade inválida | ✓ | ✓ (sem o ID da regra) |
  | Combinação com tipo e área | ✓ | – |
  | Oportunidades encerradas não aparecem (RN06) | ✓ | – |

- **Documentação:** só com contexto a IA atualizou a especificação (RN10 e CA11) e registrou o próprio uso no `registro_ia.md`, como pede o `AGENTS.md`.

**Evidências:**

- prints do `npm test` em `docs/evidencias/experimento-rodada-3.png`, na branch `experimento-rodada-3`, e em `docs/evidencias/experimento-rodada-4.png`, na branch `experimento-rodada-4`;
- diferenças de código nas branches.

## 5. Análise

### Experimento 1 – Ferramentas

As duas ferramentas identificaram a mesma causa: um texto sem espaços alargava o cartão, e a grade não deixava o cartão encolher. As duas também aplicaram a mesma correção principal.

A diferença esteve no **escopo da alteração**:

- **Claude:** uma mudança menor e focada.
- **ChatGPT:** quase o dobro de linhas, mexendo em partes que não tinham relação com a tarefa:
  - reescreveu comentários;
  - removeu o estilo dos subtítulos da página de detalhe;
  - usou `overflow-x: clip`, que pode esconder outros problemas de largura em vez de revelá-los.

Mudanças fora do escopo aumentam o trabalho de revisão e o risco de efeitos colaterais.

Nenhuma das duas ferramentas precisou de pedido de correção, e as duas levaram cerca de 1 minuto. Portanto, tempo e correções não diferenciaram as ferramentas nesta tarefa; a diferença ficou no escopo e no cuidado da alteração.

### Experimento 2 – Contexto

Com ou sem contexto, a IA implementou o filtro de forma funcional e respeitando as camadas. Os testes passaram nas duas rodadas, e o código de produção ficou quase igual.

Uma explicação provável é que o próprio código do projeto já serve de contexto. Ele tem comentários com IDs de regra, testes nomeados por regra e a validação de tipo e área no service, e a IA seguiu esse padrão mesmo sem o `AGENTS.md`.

A diferença apareceu no que **não é obrigatório para funcionar, mas o projeto exige**:

- **Cobertura de testes:** 4 testes com contexto, contra 2 sem. Só com contexto houve o teste de combinação de filtros e o teste de oportunidades encerradas.
- **Rastreabilidade:** com contexto, todos os testes novos e a validação citam o ID da regra.
- **Documentação:** só com contexto a especificação foi atualizada e o uso de IA foi registrado.

Ou seja, o `AGENTS.md` não mudou **se** a tarefa funcionaria. Ele mudou **o quanto** o resultado seguiu os padrões de qualidade do projeto.

Nas duas rodadas, a tarefa funcionou de primeira, sem pedido de correção, e levou cerca de 5 minutos. Ou seja, o contexto extra não deixou a execução mais lenta, mas também não a acelerou de forma perceptível.

## 6. Limites da comparação

- **Amostra pequena:** 2 tarefas e 4 execuções, e cada condição foi executada uma única vez. Os resultados não permitem generalizar.
- **Variação da IA:** o mesmo prompt pode gerar respostas diferentes a cada execução.
- **Aprendizado:** a mesma pessoa executou as duas rodadas de cada tarefa e, na segunda vez, já conhecia a tarefa. No experimento 2, o prompt com contexto foi feito primeiro, para não ser ajudado por essa experiência. No experimento 1, o ChatGPT foi executado depois do Claude.
- **Ferramentas diferentes entre os experimentos:** o experimento 1 usou chats com arquivos anexados, e o experimento 2 usou uma ferramenta que lê o repositório. Por isso, os experimentos não podem ser comparados entre si.
- **Contexto implícito no código:** no experimento 2, mesmo sem o `AGENTS.md`, a IA teve acesso ao código, que já segue os padrões do projeto. A diferença medida é a do contexto **explícito**, e não a da ausência total de contexto.
- **Verificação visual na T1:** a T1 não tem testes automatizados e foi avaliada visualmente, apenas no celular (360px). O efeito das alterações no layout do computador não foi avaliado; por isso, a remoção de um estilo pelo ChatGPT foi identificada pela leitura do código, e não pela tela.
- **Medição de tempo aproximada:** os tempos foram registrados de forma aproximada (cerca de 1 minuto na T1 e 5 minutos na T2) e incluem aplicar o código e rodar os comandos. Diferenças pequenas de tempo entre as condições não puderam ser medidas.

## 7. Conclusão

**Experimento 1:** as duas ferramentas resolveram o problema principal.

- O Claude produziu uma alteração mais enxuta.
- O ChatGPT alterou partes não relacionadas à tarefa, incluindo a remoção de um estilo existente.

Isso reforça a necessidade de revisar o `git diff` de qualquer código gerado, e não apenas o resultado visual.

**Experimento 2:** fornecer o `AGENTS.md` e a especificação não foi necessário para a funcionalidade funcionar. Ainda assim, resultou em:

- mais testes;
- testes rastreáveis às regras de negócio;
- documentação atualizada.

Essas três coisas são exigências do próprio projeto.