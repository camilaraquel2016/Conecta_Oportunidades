# Especificação — Conecta Oportunidades

## 1. Problema

Quem procura emprego, estágio, curso ou oficina depende de oportunidades espalhadas em grupos de WhatsApp, Instagram e sites diversos, perdendo tempo e oportunidades.

## 2. Público

| Perfil | Precisa de cadastro? | O que faz |
|---|---|---|
| Visitante | Não | Lista, filtra e abre oportunidades e acessa as formas de contato informadas (e-mail, WhatsApp ou link) |
| Publicador | Sim | Cria, edita e encerra as próprias oportunidades |

## 3. Fluxo principal

1. O publicador se cadastra e faz login.
2. Cadastra uma oportunidade com título, descrição, tipo, área de atuação e ao menos um contato.
3. A oportunidade aparece na vitrine pública.
4. O visitante filtra por tipo, por área e por modalidade ou busca por texto, abre a oportunidade e clica no contato (e-mail, WhatsApp ou link).
5. O publicador edita ou encerra a oportunidade; a encerrada deixa de aparecer na vitrine.

## 4. Escopo

**Dentro:** cadastro e login; criar, editar e encerrar oportunidades próprias; vitrine pública com filtro por tipo, por área de atuação, por modalidade e busca.

**Fora:** candidatura pela plataforma, chat, upload de imagens, recuperação de senha, moderação/administração, notificações, expiração automática.

## 5. Entidades

**Usuário:** id, nome, e-mail (único), senha (hash).

**Oportunidade:** id, publicador da oportunidade (usuário que a cadastrou), título, descrição, tipo, área de atuação, local, modalidade (presencial/remoto/híbrido), contato por e-mail, contato por WhatsApp, link de contato, status (ABERTA/ENCERRADA), data de criação e data de encerramento (preenchida apenas ao encerrar).

## 6. Regras de negócio

| ID | Regra |
|---|---|
| RN01 | Somente usuário autenticado pode criar, editar ou encerrar oportunidades. |
| RN02 | Um usuário só pode editar ou encerrar oportunidades que ele mesmo criou. |
| RN03 | Título (5–100 caracteres), descrição (20–2000 caracteres) e tipo são obrigatórios. |
| RN04 | Tipo deve ser um de: EMPREGO, ESTAGIO, CURSO, OFICINA. |
| RN05 | Deve haver ao menos um contato; e-mail em formato válido, WhatsApp como telefone brasileiro (DDD + número) e link como URL `https`. |
| RN06 | A vitrine pública exibe apenas oportunidades com status ABERTA. |
| RN07 | Encerrar não apaga: altera o status para ENCERRADA e registra a data. Não é possível reabrir. |
| RN08 | Oportunidade encerrada não pode ser editada. |
| RN09 | E-mail de cadastro é único; senha com no mínimo 8 caracteres, armazenada apenas como hash. |
| RN10 | A vitrine permite filtro por tipo, por área e por modalidade (combináveis) e busca por texto no título, ordenada da mais recente para a mais antiga. |
| RN11 | Toda oportunidade tem uma área de atuação, escolhida de uma lista fixa de 16 áreas. Quem não se encaixa em nenhuma escolhe "Outras áreas". |

## 7. Critérios de aceitação

| ID | Critério | Regra |
|---|---|---|
| CA01 | Sem login, criar/editar/encerrar retorna 401. | RN01 |
| CA02 | Usuário B tentando editar ou encerrar oportunidade de A recebe 403. | RN02 |
| CA03 | Oportunidade com título, descrição ou tipo inválido é rejeitada com 400 e mensagem explicando o campo. | RN03, RN04 |
| CA04 | Oportunidade sem nenhum contato, ou com contato em formato inválido, é rejeitada com 400. | RN05 |
| CA05 | Após encerrar, a oportunidade não aparece na listagem pública. | RN06, RN07 |
| CA06 | Tentar editar ou reabrir oportunidade encerrada retorna 409. | RN07, RN08 |
| CA07 | Cadastro com e-mail já existente retorna 409; senha curta retorna 400; a senha não é salva em texto puro. | RN09 |
| CA08 | Filtrar por tipo retorna apenas oportunidades daquele tipo, da mais recente para a mais antiga. | RN10 |
| CA09 | Filtrar por tipo e área ao mesmo tempo retorna apenas oportunidades que atendem aos dois filtros. | RN10 |
| CA10 | Oportunidade sem área, ou com área fora da lista, é rejeitada com 400. | RN11 |
| CA11 | Filtrar por modalidade retorna apenas oportunidades abertas daquela modalidade, combinável com tipo e área; modalidade fora da lista retorna 400. | RN10 |

## 8. Áreas de atuação

Administração e Escritório, Agronegócio, Alimentação e Gastronomia, Artes e Cultura, Atendimento e Vendas, Beleza e Estética, Comunicação, Marketing e Design, Construção e Manutenção, Educação, Finanças e Contabilidade, Indústria e Produção, Limpeza e Serviços Gerais, Logística e Transporte, Saúde, Tecnologia da Informação e Outras áreas.