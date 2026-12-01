-- =========================================================
-- Dados de demonstração do Conecta Oportunidades
-- Todos os nomes, e-mails e telefones são FICTÍCIOS.
--
-- Senha de todos os publicadores: senha1234
-- Rodar num banco vazio (veja o README).
-- =========================================================

-- pgcrypto permite gerar o hash bcrypt da senha dentro do próprio banco
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------------------------------------------------------
-- Publicadores
-- ---------------------------------------------------------
INSERT INTO usuarios (id, nome, email, senha_hash) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Mercadinho Boa Vizinhança', 'contato@boavizinhanca.exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('22222222-2222-2222-2222-222222222222', 'Clínica Bem Viver', 'rh@bemviver.exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('33333333-3333-3333-3333-333333333333', 'Escritório Contábil Ribeiro & Sousa', 'vagas@ribeirosousa.exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('44444444-4444-4444-4444-444444444444', 'Associação Comunitária Boa Esperança', 'projetos@boaesperanca.exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('55555555-5555-5555-5555-555555555555', 'Maria Exemplo', 'maria@exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('66666666-6666-6666-6666-666666666666', 'Escola Profissional Saber Mais', 'cursos@sabermais.exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('77777777-7777-7777-7777-777777777777', 'Construtora Alicerce Forte', 'rh@alicerceforte.exemplo.com', crypt('senha1234', gen_salt('bf', 10))),
  ('88888888-8888-8888-8888-888888888888', 'Fábrica de Doces Sabor do Piauí', 'vagas@sabordopiaui.exemplo.com', crypt('senha1234', gen_salt('bf', 10)));

-- ---------------------------------------------------------
-- Oportunidades
-- ---------------------------------------------------------
INSERT INTO oportunidades
  (publicador_id, titulo, descricao, tipo, area, local, modalidade,
   contato_email, contato_whatsapp, contato_link, status, criado_em, encerrado_em)
VALUES

-- 1. Mercadinho Boa Vizinhança
('11111111-1111-1111-1111-111111111111',
 'Operador(a) de caixa',
 E'Atendimento no caixa, conferência de troco e organização do setor de frente de loja.\n\nRequisitos: ensino médio completo e boa comunicação. Não é necessária experiência; oferecemos treinamento.\n\nEscala 6x1, das 13h às 21h. Vale-transporte e alimentação no local.',
 'EMPREGO', 'ATENDIMENTO_VENDAS', 'Monte Castelo, Teresina - PI', 'PRESENCIAL',
 'contato@boavizinhanca.exemplo.com', '86900000001', NULL,
 'ABERTA', now() - interval '2 hours', NULL),

('11111111-1111-1111-1111-111111111111',
 'Repositor(a) de mercadorias',
 E'Reposição de produtos nas prateleiras, conferência de validade e organização do estoque.\n\nRequisitos: ensino fundamental completo e disponibilidade de horário.\n\nTurno da manhã, das 6h às 14h. Vale-transporte e cesta básica.',
 'EMPREGO', 'LOGISTICA_TRANSPORTE', 'Monte Castelo, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000001', NULL,
 'ABERTA', now() - interval '1 day', NULL),

('11111111-1111-1111-1111-111111111111',
 'Auxiliar de limpeza',
 E'Limpeza da área de vendas, banheiros e depósito.\n\nTurno da noite. Vaga já preenchida.',
 'EMPREGO', 'LIMPEZA_SERVICOS_GERAIS', 'Fátima, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000001', NULL,
 'ENCERRADA', now() - interval '20 days', now() - interval '6 days'),

-- 2. Clínica Bem Viver
('22222222-2222-2222-2222-222222222222',
 'Técnico(a) de enfermagem',
 E'Atuação no setor de coleta e no apoio aos atendimentos ambulatoriais.\n\nRequisitos: curso técnico em enfermagem concluído e registro ativo no conselho de classe. Experiência de 6 meses é um diferencial.\n\nPlantões de 12x36. Salário compatível com o piso da categoria.',
 'EMPREGO', 'SAUDE', 'Ininga, Teresina - PI', 'PRESENCIAL',
 'rh@bemviver.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '5 hours', NULL),

('22222222-2222-2222-2222-222222222222',
 'Recepcionista de clínica',
 E'Agendamento de consultas, recepção de pacientes e atendimento telefônico.\n\nRequisitos: ensino médio completo, conhecimentos básicos de informática e gosto por atendimento ao público.\n\nSegunda a sexta, das 7h às 17h. Vale-transporte e plano de saúde.',
 'EMPREGO', 'ADMINISTRACAO', 'Ininga, Teresina - PI', 'PRESENCIAL',
 'rh@bemviver.exemplo.com', '86900000002', NULL,
 'ABERTA', now() - interval '3 days', NULL),

-- 3. Escritório Contábil Ribeiro & Sousa
('33333333-3333-3333-3333-333333333333',
 'Estágio em contabilidade',
 E'Apoio na organização de documentos fiscais, lançamentos contábeis e conciliação bancária.\n\nRequisitos: estar cursando Ciências Contábeis ou Administração a partir do 3º período.\n\n4 horas por dia, pela manhã. Bolsa e auxílio-transporte.',
 'ESTAGIO', 'FINANCAS_CONTABILIDADE', 'Centro, Teresina - PI', 'PRESENCIAL',
 'vagas@ribeirosousa.exemplo.com', NULL, 'https://ribeirosousa.exemplo.com/estagio',
 'ABERTA', now() - interval '6 hours', NULL),

('33333333-3333-3333-3333-333333333333',
 'Auxiliar administrativo',
 E'Atendimento a clientes, controle de planilhas, arquivo de documentos e emissão de boletos.\n\nRequisitos: ensino médio completo e domínio de Excel básico.\n\nTrês dias no escritório e dois em casa. Vale-transporte nos dias presenciais.',
 'EMPREGO', 'ADMINISTRACAO', 'Centro, Teresina - PI', 'HIBRIDO',
 'vagas@ribeirosousa.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '4 days', NULL),

-- 4. Associação Comunitária Boa Esperança
('44444444-4444-4444-4444-444444444444',
 'Curso de informática para iniciantes',
 E'Curso gratuito com aulas de digitação, uso do computador, internet e e-mail.\n\nPúblico: jovens e adultos que nunca usaram o computador. Não precisa levar material.\n\nAulas às terças e quintas, das 14h às 16h, durante dois meses. Certificado ao final.',
 'CURSO', 'TECNOLOGIA', 'Promorar, Teresina - PI', 'PRESENCIAL',
 'projetos@boaesperanca.exemplo.com', '86900000004', NULL,
 'ABERTA', now() - interval '8 hours', NULL),

('44444444-4444-4444-4444-444444444444',
 'Oficina de violão para jovens',
 E'Oficina gratuita de violão para jovens de 12 a 18 anos. A associação empresta os instrumentos durante as aulas.\n\nSábados, das 9h às 11h. Vagas limitadas: inscrição pelo WhatsApp.',
 'OFICINA', 'ARTES_CULTURA', 'Promorar, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000004', NULL,
 'ABERTA', now() - interval '2 days', NULL),

('44444444-4444-4444-4444-444444444444',
 'Oficina de horta comunitária',
 E'Aprenda a montar e cuidar de uma horta em pequenos espaços: preparo da terra, plantio, compostagem e irrigação.\n\nEncontro único de 4 horas, aberto à comunidade. As mudas produzidas serão doadas aos participantes.',
 'OFICINA', 'AGRONEGOCIO', 'Santa Maria da Codipi, Teresina - PI', 'PRESENCIAL',
 'projetos@boaesperanca.exemplo.com', '86900000004', NULL,
 'ABERTA', now() - interval '9 days', NULL),

('44444444-4444-4444-4444-444444444444',
 'Oficina de currículo e entrevista',
 E'Como montar um currículo simples e se preparar para entrevistas de emprego.\n\nOficina já realizada.',
 'OFICINA', 'OUTRAS', 'Centro, Teresina - PI', 'PRESENCIAL',
 'projetos@boaesperanca.exemplo.com', NULL, NULL,
 'ENCERRADA', now() - interval '25 days', now() - interval '10 days'),

-- 5. Maria Exemplo (pessoa física e pequenos negócios do bairro)
('55555555-5555-5555-5555-555555555555',
 'Auxiliar de cozinha',
 E'Restaurante de comida regional procura auxiliar para pré-preparo, organização da cozinha e lavagem de utensílios.\n\nNão exige experiência. Segunda a sábado, das 9h às 16h. Almoço no local.',
 'EMPREGO', 'ALIMENTACAO', 'Jóquei, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000005', NULL,
 'ABERTA', now() - interval '30 minutes', NULL),

('55555555-5555-5555-5555-555555555555',
 'Eletricista predial',
 E'Manutenção elétrica em condomínios residenciais: troca de lâmpadas, tomadas, disjuntores e pequenos reparos.\n\nRequisitos: curso de eletricista e NR-10. Experiência comprovada.\n\nSegunda a sexta, horário comercial.',
 'EMPREGO', 'CONSTRUCAO_MANUTENCAO', 'São Cristóvão, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', '86900000005', NULL,
 'ABERTA', now() - interval '5 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Manicure e pedicure',
 E'Salão de beleza procura manicure e pedicure com experiência.\n\nTrabalho por comissão, de terça a sábado. O salão fornece o material.',
 'EMPREGO', 'BELEZA_ESTETICA', 'Piçarra, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000005', NULL,
 'ABERTA', now() - interval '6 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Estágio em suporte de TI',
 E'Apoio na manutenção de computadores, instalação de programas e atendimento aos usuários de uma escola particular.\n\nRequisitos: estar cursando técnico ou superior em Informática, Redes ou áreas afins.\n\n6 horas por dia. Bolsa e auxílio-transporte.',
 'ESTAGIO', 'TECNOLOGIA', 'Santa Isabel, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '7 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Estágio em mídias sociais',
 E'Criação de posts, legendas e acompanhamento das redes sociais de pequenos negócios do bairro.\n\nRequisitos: estar cursando Publicidade, Jornalismo, Design ou Marketing. Ter portfólio é um diferencial.\n\nTrabalho remoto, 4 horas por dia.',
 'ESTAGIO', 'COMUNICACAO_DESIGN', NULL, 'REMOTO',
 'maria@exemplo.com', NULL, 'https://portfolio.exemplo.com/vaga-midias',
 'ABERTA', now() - interval '8 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Entregador(a) com moto própria',
 E'Entregas de pedidos de farmácia e lanchonetes na zona Norte.\n\nRequisitos: CNH categoria A e moto própria em bom estado.\n\nPagamento por entrega, com bônus por produtividade.',
 'EMPREGO', 'LOGISTICA_TRANSPORTE', 'Mocambinho, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000005', NULL,
 'ABERTA', now() - interval '10 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Curso gratuito de Excel básico',
 E'Curso online de 20 horas para iniciantes: planilhas, fórmulas simples, gráficos e formatação.\n\nAulas gravadas, para assistir no seu horário. Certificado ao final.',
 'CURSO', 'ADMINISTRACAO', NULL, 'REMOTO',
 NULL, NULL, 'https://cursos.exemplo.com/excel-basico',
 'ABERTA', now() - interval '12 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Curso de boas práticas na manipulação de alimentos',
 E'Curso gratuito para quem trabalha ou quer trabalhar com alimentação: higiene, armazenamento e prevenção de contaminação.\n\nEncontro de 8 horas. Certificado ao final.',
 'CURSO', 'ALIMENTACAO', 'Centro, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '15 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Oficina de redação para o ENEM',
 E'Oficina gratuita com correção de redações e dicas sobre a estrutura do texto dissertativo-argumentativo.\n\nTrês encontros aos sábados, das 8h às 11h. Traga caderno e caneta.',
 'OFICINA', 'EDUCACAO', 'Parque Piauí, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', '86900000005', NULL,
 'ABERTA', now() - interval '18 days', NULL),

-- 6. Escola Profissional Saber Mais
('66666666-6666-6666-6666-666666666666',
 'Curso de atendimento ao cliente',
 E'Curso gratuito sobre comunicação, postura profissional e como lidar com clientes difíceis.\n\nIdeal para quem busca o primeiro emprego no comércio.\n\n4 encontros às segundas, das 18h às 21h. Certificado ao final.',
 'CURSO', 'ATENDIMENTO_VENDAS', 'Centro, Teresina - PI', 'PRESENCIAL',
 'cursos@sabermais.exemplo.com', '86900000006', NULL,
 'ABERTA', now() - interval '3 hours', NULL),

('66666666-6666-6666-6666-666666666666',
 'Curso de auxiliar de farmácia',
 E'Noções de atendimento em farmácia, organização de medicamentos, receitas e boas práticas.\n\nRequisito: ensino médio completo ou cursando o 3º ano.\n\n60 horas, aulas à noite. Taxa social de matrícula.',
 'CURSO', 'SAUDE', 'Cabral, Teresina - PI', 'PRESENCIAL',
 'cursos@sabermais.exemplo.com', NULL, 'https://sabermais.exemplo.com/farmacia',
 'ABERTA', now() - interval '1 day 4 hours', NULL),

('66666666-6666-6666-6666-666666666666',
 'Curso de rotinas de departamento pessoal',
 E'Folha de pagamento, admissão, férias e rescisão na prática.\n\nPara quem já trabalha ou quer trabalhar em escritórios e setores de RH.\n\n40 horas, aulas online ao vivo às quartas.',
 'CURSO', 'FINANCAS_CONTABILIDADE', NULL, 'REMOTO',
 'cursos@sabermais.exemplo.com', NULL, 'https://sabermais.exemplo.com/dp',
 'ABERTA', now() - interval '4 days', NULL),

('66666666-6666-6666-6666-666666666666',
 'Curso de design gráfico com ferramentas gratuitas',
 E'Criação de artes para redes sociais, cartazes e cardápios usando programas gratuitos.\n\nNão precisa ter computador em casa: as aulas acontecem no laboratório da escola.\n\n30 horas, aos sábados pela manhã.',
 'CURSO', 'COMUNICACAO_DESIGN', 'Centro, Teresina - PI', 'PRESENCIAL',
 'cursos@sabermais.exemplo.com', '86900000006', NULL,
 'ABERTA', now() - interval '6 days', NULL),

('66666666-6666-6666-6666-666666666666',
 'Curso de cabeleireiro iniciante',
 E'Cortes básicos, escova, hidratação e higiene do salão.\n\nO material de prática é fornecido pela escola.\n\n3 meses, duas vezes por semana à tarde. Certificado ao final.',
 'CURSO', 'BELEZA_ESTETICA', 'Buenos Aires, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000006', NULL,
 'ABERTA', now() - interval '11 days', NULL),

('66666666-6666-6666-6666-666666666666',
 'Estágio em secretaria escolar',
 E'Atendimento a pais e alunos, organização de matrículas e arquivo de documentos.\n\nRequisitos: estar cursando ensino superior em qualquer área.\n\n4 horas por dia, à tarde. Bolsa e auxílio-transporte.',
 'ESTAGIO', 'EDUCACAO', 'Centro, Teresina - PI', 'PRESENCIAL',
 'cursos@sabermais.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '2 days 3 hours', NULL),

('66666666-6666-6666-6666-666666666666',
 'Oficina de programação para adolescentes',
 E'Primeiros passos em lógica de programação com jogos e desafios.\n\nPara jovens de 13 a 17 anos. Não precisa de experiência.\n\nQuatro encontros nas férias, das 8h às 11h.',
 'OFICINA', 'TECNOLOGIA', 'Centro, Teresina - PI', 'PRESENCIAL',
 'cursos@sabermais.exemplo.com', '86900000006', NULL,
 'ABERTA', now() - interval '5 hours', NULL),

-- 7. Construtora Alicerce Forte
('77777777-7777-7777-7777-777777777777',
 'Servente de obras',
 E'Apoio aos pedreiros, preparo de massa, transporte de materiais e limpeza do canteiro.\n\nNão exige experiência. Equipamentos de proteção fornecidos.\n\nSegunda a sexta, das 7h às 17h. Vale-transporte e café da manhã.',
 'EMPREGO', 'CONSTRUCAO_MANUTENCAO', 'Morada do Sol, Teresina - PI', 'PRESENCIAL',
 'rh@alicerceforte.exemplo.com', '86900000007', NULL,
 'ABERTA', now() - interval '1 hour', NULL),

('77777777-7777-7777-7777-777777777777',
 'Pedreiro(a) com experiência',
 E'Execução de alvenaria, reboco e assentamento de pisos em obras residenciais.\n\nRequisito: experiência comprovada de pelo menos 1 ano.\n\nSalário compatível com a função, mais produção.',
 'EMPREGO', 'CONSTRUCAO_MANUTENCAO', 'Horto, Teresina - PI', 'PRESENCIAL',
 'rh@alicerceforte.exemplo.com', '86900000007', NULL,
 'ABERTA', now() - interval '2 days', NULL),

('77777777-7777-7777-7777-777777777777',
 'Estágio em engenharia civil',
 E'Acompanhamento de obras, controle de materiais e apoio no planejamento.\n\nRequisitos: estar cursando Engenharia Civil ou Técnico em Edificações.\n\n6 horas por dia. Bolsa, auxílio-transporte e seguro.',
 'ESTAGIO', 'CONSTRUCAO_MANUTENCAO', 'Horto, Teresina - PI', 'PRESENCIAL',
 'rh@alicerceforte.exemplo.com', NULL, 'https://alicerceforte.exemplo.com/estagio',
 'ABERTA', now() - interval '3 days', NULL),

('77777777-7777-7777-7777-777777777777',
 'Motorista de caminhão (CNH D)',
 E'Transporte de materiais de construção entre o depósito e as obras.\n\nRequisitos: CNH categoria D e curso de direção defensiva.\n\nSegunda a sábado. Salário fixo e diárias.',
 'EMPREGO', 'LOGISTICA_TRANSPORTE', 'Planalto Uruguai, Teresina - PI', 'PRESENCIAL',
 'rh@alicerceforte.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '8 days', NULL),

-- 8. Fábrica de Doces Sabor do Piauí
('88888888-8888-8888-8888-888888888888',
 'Auxiliar de produção',
 E'Preparo e embalagem de doces regionais, como doce de caju e cajuína, seguindo as normas de higiene.\n\nNão exige experiência. Uniforme e treinamento fornecidos.\n\nTurno da manhã, das 6h às 15h. Vale-transporte e alimentação.',
 'EMPREGO', 'INDUSTRIA_PRODUCAO', 'Satélite, Teresina - PI', 'PRESENCIAL',
 'vagas@sabordopiaui.exemplo.com', '86900000008', NULL,
 'ABERTA', now() - interval '4 hours', NULL),

('88888888-8888-8888-8888-888888888888',
 'Operador(a) de máquina de embalagem',
 E'Operação e limpeza da máquina de embalagem e controle da quantidade produzida.\n\nRequisito: experiência em indústria é um diferencial.\n\nEscala 6x1, turno da tarde.',
 'EMPREGO', 'INDUSTRIA_PRODUCAO', 'Satélite, Teresina - PI', 'PRESENCIAL',
 'vagas@sabordopiaui.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '9 days', NULL),

('88888888-8888-8888-8888-888888888888',
 'Vendedor(a) externo',
 E'Visita a mercadinhos e lanchonetes da cidade para apresentar e vender os produtos da fábrica.\n\nRequisitos: boa comunicação e CNH categoria A ou B.\n\nSalário fixo mais comissão e ajuda de combustível.',
 'EMPREGO', 'ATENDIMENTO_VENDAS', 'Teresina - PI', 'PRESENCIAL',
 'vagas@sabordopiaui.exemplo.com', '86900000008', NULL,
 'ABERTA', now() - interval '12 days', NULL),

('88888888-8888-8888-8888-888888888888',
 'Estágio em controle de qualidade de alimentos',
 E'Apoio nas análises de qualidade, registro de temperaturas e conferência de rótulos.\n\nRequisitos: estar cursando Nutrição, Engenharia de Alimentos ou Técnico em Alimentos.\n\n4 horas por dia. Bolsa e auxílio-transporte.',
 'ESTAGIO', 'INDUSTRIA_PRODUCAO', 'Satélite, Teresina - PI', 'PRESENCIAL',
 'vagas@sabordopiaui.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '13 days', NULL),

('88888888-8888-8888-8888-888888888888',
 'Oficina de doces regionais',
 E'Aprenda a fazer doce de caju, doce de leite e cocada para vender em casa.\n\nAberta à comunidade. Os participantes levam o que produzirem.\n\nEncontro único de 3 horas, num sábado à tarde.',
 'OFICINA', 'ALIMENTACAO', 'Satélite, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000008', NULL,
 'ABERTA', now() - interval '1 day 2 hours', NULL),

-- Mais oportunidades variadas
('22222222-2222-2222-2222-222222222222',
 'Oficina de primeiros socorros',
 E'Como agir em engasgos, desmaios, cortes e queimaduras até a chegada do atendimento médico.\n\nAberta à comunidade, com prática em bonecos de treinamento.\n\nEncontro único de 4 horas, num sábado de manhã. Certificado de participação.',
 'OFICINA', 'SAUDE', 'Angelim, Teresina - PI', 'PRESENCIAL',
 'rh@bemviver.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '16 days', NULL),

('33333333-3333-3333-3333-333333333333',
 'Assistente financeiro(a)',
 E'Contas a pagar e a receber, conciliação bancária e emissão de notas fiscais.\n\nRequisitos: curso superior em andamento ou concluído em Administração ou Contábeis.\n\nSegunda a sexta, das 8h às 18h. Vale-transporte e vale-refeição.',
 'EMPREGO', 'FINANCAS_CONTABILIDADE', 'Ilhotas, Teresina - PI', 'PRESENCIAL',
 'vagas@ribeirosousa.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '7 hours', NULL),

('44444444-4444-4444-4444-444444444444',
 'Oficina de teatro comunitário',
 E'Exercícios de expressão, improviso e montagem de uma pequena peça com o grupo.\n\nAberta a todas as idades.\n\nQuartas-feiras, das 18h às 20h.',
 'OFICINA', 'ARTES_CULTURA', 'Renascença, Teresina - PI', 'PRESENCIAL',
 'projetos@boaesperanca.exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '20 days', NULL),

('44444444-4444-4444-4444-444444444444',
 'Curso de cultivo de hortaliças sem agrotóxico',
 E'Técnicas de plantio, adubação orgânica e controle natural de pragas para pequenos produtores.\n\nCurso gratuito com aulas práticas na horta da associação.\n\n6 encontros aos sábados de manhã.',
 'CURSO', 'AGRONEGOCIO', 'Santa Maria da Codipi, Teresina - PI', 'PRESENCIAL',
 'projetos@boaesperanca.exemplo.com', '86900000004', NULL,
 'ABERTA', now() - interval '17 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Diarista para limpeza residencial',
 E'Limpeza de casa duas vezes por semana, às terças e sextas.\n\nPagamento por diária, combinado na entrevista.',
 'EMPREGO', 'LIMPEZA_SERVICOS_GERAIS', 'Noivos, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000005', NULL,
 'ABERTA', now() - interval '45 minutes', NULL),

('55555555-5555-5555-5555-555555555555',
 'Professor(a) de reforço escolar',
 E'Aulas de reforço de matemática e português para alunos do ensino fundamental.\n\nRequisito: estar cursando licenciatura ou pedagogia.\n\nTardes de segunda a quinta. Pagamento por hora-aula.',
 'EMPREGO', 'EDUCACAO', 'Vermelha, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', '86900000005', NULL,
 'ABERTA', now() - interval '2 days 6 hours', NULL),

('55555555-5555-5555-5555-555555555555',
 'Estágio em marketing digital',
 E'Apoio na criação de campanhas, análise de resultados e atendimento pelas redes sociais de uma loja de roupas.\n\nRequisitos: estar cursando Marketing, Publicidade ou Administração.\n\nHíbrido: dois dias na loja e três em casa.',
 'ESTAGIO', 'COMUNICACAO_DESIGN', 'Fátima, Teresina - PI', 'HIBRIDO',
 'maria@exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '10 days', NULL),

('55555555-5555-5555-5555-555555555555',
 'Garçom ou garçonete para fins de semana',
 E'Atendimento às mesas em restaurante de comida regional.\n\nSextas, sábados e domingos, das 18h à meia-noite. Diária mais gorjetas.',
 'EMPREGO', 'ALIMENTACAO', 'Jóquei, Teresina - PI', 'PRESENCIAL',
 NULL, '86900000005', NULL,
 'ENCERRADA', now() - interval '22 days', now() - interval '3 days'),

('55555555-5555-5555-5555-555555555555',
 'Oficina de artesanato com materiais recicláveis',
 E'Produção de peças decorativas com garrafas, papelão e retalhos, com dicas para vender o que for produzido.\n\nAberta à comunidade. Materiais fornecidos.\n\nDois encontros às quintas, das 14h às 17h.',
 'OFICINA', 'OUTRAS', 'Lourival Parente, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', NULL, NULL,
 'ABERTA', now() - interval '6 days 5 hours', NULL),

('55555555-5555-5555-5555-555555555555',
 'Atendente de loja de roupas',
 E'Atendimento aos clientes, organização da vitrine e do provador e apoio no caixa.\n\nRequisitos: ensino médio completo e gosto por moda.\n\nEscala 6x1, horário comercial. Comissão sobre vendas.',
 'EMPREGO', 'ATENDIMENTO_VENDAS', 'Fátima, Teresina - PI', 'PRESENCIAL',
 'maria@exemplo.com', '86900000005', NULL,
 'ABERTA', now() - interval '14 days', NULL);