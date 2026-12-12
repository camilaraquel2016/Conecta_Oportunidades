# Conecta Oportunidades

Plataforma web para divulgação de oportunidades em Teresina (PI): **empregos, estágios, cursos e oficinas** em um só lugar.

## Problema

Quem procura emprego, estágio, curso ou oficina depende de oportunidades espalhadas em grupos de WhatsApp, Instagram e sites diversos, perdendo tempo e oportunidades.

## Solução

- **Visitantes** acessam sem cadastro, filtram por tipo, área de atuação e título, e usam as formas de contato informadas na oportunidade (e-mail, WhatsApp ou link).
- **Publicadores** se cadastram para criar, editar e encerrar as próprias oportunidades.

Projeto acadêmico. Todos os dados de demonstração são **fictícios**.

**Equipe:** Camila Raquel Sousa de Brito e Ariele de Macedo Silva

---

## Sumário

1. [Tecnologias](#tecnologias)
2. [Como rodar](#como-rodar) — com ou sem Docker
3. [Dados de demonstração e logins](#dados-de-demonstração-e-logins)
4. [Testes](#testes)
5. [Arquitetura](#arquitetura)
6. [Rotas da API](#rotas-da-api)
7. [Limitações conhecidas](#limitações-conhecidas)
8. [Documentação](#documentação)

---

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Front-end | React + TypeScript (Vite), React Router |
| Back-end | Node.js + Express + TypeScript |
| Banco de dados | PostgreSQL |
| Autenticação | Própria: senha com bcrypt e sessão com JWT |
| Testes | Vitest |
| Containers | Docker e Docker Compose (Nginx para servir o front-end) |

---

## Como rodar

Escolha **uma** das duas formas:

| Forma | Precisa instalar | Site em |
|---|---|---|
| [A. Com Docker](#a-com-docker) | Docker | http://localhost:8080 |
| [B. Sem Docker](#b-sem-docker) | PostgreSQL 13+ e Node.js 20+ | http://localhost:5173 |

Todos os comandos abaixo partem da **raiz do repositório**.

### A. Com Docker

Sobe o banco, a API e o site.

```bash
docker compose up --build -d
```

Depois, carregue os dados de demonstração (opcional, mas recomendado):

```bash
docker cp backend/db/seed.sql conecta-db:/seed.sql
docker exec conecta-db psql -U postgres -d conecta -f /seed.sql
```

Abra **http://localhost:8080**.

Para desligar: `docker compose down`. Para apagar também os dados: `docker compose down -v`.

### B. Sem Docker

**1. Instalar** o PostgreSQL 13+ e o Node.js 20+. Guarde a senha do usuário `postgres` definida na instalação.

**2. Criar o banco e as tabelas**

```bash
psql -U postgres -c "CREATE DATABASE conecta;"
psql -U postgres -d conecta -f backend/db/init/001_criar_tabelas.sql
psql -U postgres -d conecta -f backend/db/init/002_adicionar_area.sql
```

**3. Carregar os dados de demonstração** (opcional, mas recomendado)

```bash
psql -U postgres -d conecta -f backend/db/seed.sql
```

> **Windows:** para os acentos não serem corrompidos, rode antes no PowerShell:
> `$env:PGCLIENTENCODING="UTF8"`

**4. Back-end** (terminal 1)

```bash
cd backend
cp .env.example .env
```

No Windows (cmd), use `copy .env.example .env` no lugar do `cp`.

No `.env`, troque a senha da `DATABASE_URL` pela senha do seu PostgreSQL:

```
DATABASE_URL=postgresql://postgres:SUA_SENHA@localhost:5432/conecta
```

Depois:

```bash
npm install
npm run dev
```

A API fica em **http://localhost:3000**. Para conferir: http://localhost:3000/health.

**5. Front-end** (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Abra **http://localhost:5173**.

---

## Dados de demonstração e logins

O arquivo `backend/db/seed.sql` cria **8 publicadores** e **46 oportunidades** (43 abertas e 3 encerradas), cobrindo as 16 áreas de atuação, com bairros de Teresina. Nomes, e-mails e telefones são fictícios.

### Logins de exemplo

Todos usam a senha **`senha1234`**.

| Publicador | E-mail |
|---|---|
| Mercadinho Boa Vizinhança | `contato@boavizinhanca.exemplo.com` |
| Clínica Bem Viver | `rh@bemviver.exemplo.com` |
| Escritório Contábil Ribeiro & Sousa | `vagas@ribeirosousa.exemplo.com` |
| Associação Comunitária Boa Esperança | `projetos@boaesperanca.exemplo.com` |
| Maria Exemplo | `maria@exemplo.com` |
| Escola Profissional Saber Mais | `cursos@sabermais.exemplo.com` |
| Construtora Alicerce Forte | `rh@alicerceforte.exemplo.com` |
| Fábrica de Doces Sabor do Piauí | `vagas@sabordopiaui.exemplo.com` |

---

## Testes

```bash
cd backend
npm install
npm test
```

Resultado esperado: **3 arquivos e 48 testes passando**.

| Arquivo | Testes | O que cobre |
|---|---|---|
| `oportunidade-service.test.ts` | 35 | Vitrine, criação, edição, encerramento, detalhe e área (RN02–RN08, RN10, RN11) |
| `usuario-service.test.ts` | 7 | Cadastro (RN09) |
| `auth-service.test.ts` | 6 | Login e token JWT |

Evidências das execuções estão em [`docs/evidencias/`](docs/evidencias/).

---

## Arquitetura

O back-end é organizado em camadas, com dependência sempre de cima para baixo:

```
routes → controllers → services → repositories → banco
```

| Camada | Responsabilidade | Pasta |
|---|---|---|
| routes | Liga cada URL a um controller e aplica o middleware de autenticação | `backend/src/routes` |
| controllers | Lê a requisição e devolve a resposta HTTP | `backend/src/controllers` |
| services | **Regras de negócio** (RN02–RN11) | `backend/src/services` |
| repositories | Acesso ao banco (SQL), atrás de uma interface | `backend/src/repositories` |
| middlewares | Autenticação (RN01) e tratamento de erros | `backend/src/middlewares` |
| domain | Formato das entidades (Oportunidade, Usuário) | `backend/src/domain` |

Os services dependem de **interfaces** de repositório, e não do PostgreSQL diretamente. Isso permite testá-los com repositórios em memória e trocar o banco alterando apenas a camada de repositório.

---

## Rotas da API

| Método | Rota | Login | Descrição |
|---|---|---|---|
| GET | `/oportunidades?tipo=&area=&busca=` | Não | Vitrine: oportunidades abertas, com filtros |
| GET | `/oportunidades/:id` | Não | Detalhe de uma oportunidade aberta |
| GET | `/oportunidades/minhas` | Sim | Oportunidades do usuário logado |
| POST | `/oportunidades` | Sim | Cria uma oportunidade |
| PUT | `/oportunidades/:id` | Sim | Edita uma oportunidade própria e aberta |
| PATCH | `/oportunidades/:id/encerrar` | Sim | Encerra uma oportunidade própria |
| POST | `/usuarios` | Não | Cadastro de publicador |
| POST | `/auth/login` | Não | Login (devolve o token JWT) |
| GET | `/auth/me` | Sim | Dados do usuário logado |
| GET | `/health` | Não | Verifica se a API e o banco estão no ar |

Rotas com login exigem o cabeçalho `Authorization: Bearer <token>`.

---

## Limitações conhecidas

- O projeto roda **apenas localmente**; não há hospedagem.
- A lista de **áreas de atuação é fixa no código**. Incluir uma área nova exige alterar o código e o banco.
- Os testes automatizados cobrem os **services**; as rotas HTTP foram verificadas manualmente.
- Não há recuperação de senha, moderação de conteúdo nem paginação da vitrine.
- A senha do banco e o `JWT_SECRET` no `docker-compose.yml` são apenas para demonstração local. Num ambiente real, viriam de variáveis de ambiente secretas.

---

## Documentação

| Documento | Conteúdo |
|---|---|
| [`docs/especificacao.md`](docs/especificacao.md) | Problema, escopo, regras de negócio (RN01–RN11) e critérios de aceitação |
| [`AGENTS.md`](AGENTS.md) | Instruções para o trabalho assistido por IA |
| [`docs/registro_ia.md`](docs/registro_ia.md) | Registro do uso de IA no projeto |
| [`docs/evidencias/`](docs/evidencias/) | Prints das execuções dos testes |

**Versão candidata:** tag `v0.1-candidata`.

**Entrega final:** 11/12/2026 — Tópicos Especiais em Programação.
