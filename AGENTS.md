# AGENTS.md — Instruções para assistentes de IA

Este arquivo orienta qualquer assistente de IA (Claude, Copilot, ChatGPT etc.) que trabalhe neste repositório. A equipe continua responsável por revisar e entender todo código gerado.

## Projeto

**Conecta Oportunidades** — plataforma web onde publicadores cadastrados divulgam oportunidades (emprego, estágio, curso, oficina) e visitantes, sem cadastro, as consultam e acessam as formas de contato informadas.

Especificação completa e regras de negócio: [`docs/especificacao.md`](docs/especificacao.md).

## Stack

- **Front-end:** React + TypeScript (Vite), pasta `frontend/`
- **Back-end:** Node.js + Express + TypeScript, pasta `backend/`
- **Banco:** PostgreSQL rodando em container Docker (Docker Compose). O projeto roda apenas localmente.
- **Testes:** Vitest (+ Supertest para rotas)
- **Autenticação:** própria — senha com bcrypt, sessão via JWT

## Arquitetura do back-end

Camadas, com dependência sempre de cima para baixo:

```
routes → controllers → services → repositories → banco
```

- **controllers:** leem a requisição e devolvem status HTTP. Sem regra de negócio.
- **services:** contêm TODAS as regras de negócio (RN01–RN10). Não importam Express nem SQL.
- **repositories:** apenas acesso a dados (SQL). Expostos por interface, para que os services possam ser testados com repositórios em memória.

## Regras para a IA

1. Não colocar regra de negócio em controllers, rotas ou no front-end (o front pode validar para UX, mas a regra oficial fica no service).
2. Toda regra de negócio nova ou alterada deve vir acompanhada de teste e referenciar o ID da regra (ex.: `RN02`).
3. Nunca escrever credenciais, tokens ou connection strings reais no código. Usar variáveis de ambiente e manter `.env.example` atualizado, sem segredos.
4. Usar apenas dados fictícios em seeds, testes e exemplos.
5. Não adicionar dependências sem justificar o motivo.
6. Código, nomes de variáveis e mensagens podem ser em português; manter consistência dentro de cada arquivo.
7. Não inventar resultados de testes, tempos, custos ou métricas. Resultados só valem se vierem de execução real.


## Registro de uso de IA

Toda contribuição relevante de IA deve ser anotada em [`docs/registro_ia.md`](docs/registro_ia.md): ferramenta/modelo, tarefa, o que foi aceito, o que foi alterado e como foi verificado.