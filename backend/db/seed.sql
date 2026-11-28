INSERT INTO usuarios (id, nome, email, senha_hash) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Maria Exemplo', 'maria@exemplo.com', 'hash-ficticio'),
  ('22222222-2222-2222-2222-222222222222', 'Empresa Fictícia LTDA', 'contato@ficticia.com', 'hash-ficticio');

INSERT INTO oportunidades (publicador_id, titulo, descricao, tipo, local, modalidade, contato_email, contato_whatsapp, contato_link, status, criado_em) VALUES
  ('22222222-2222-2222-2222-222222222222', 'Estágio em Desenvolvimento Web', 'Estágio para estudantes de TI com conhecimento básico em HTML, CSS e JavaScript.', 'ESTAGIO', 'Teresina - PI', 'HIBRIDO', 'vagas@ficticia.com', NULL, 'https://exemplo.com/vagas/estagio', 'ABERTA', now() - interval '1 day'),
  ('11111111-1111-1111-1111-111111111111', 'Curso gratuito de Excel básico', 'Curso online de 20 horas para iniciantes, com certificado ao final.', 'CURSO', NULL, 'REMOTO', NULL, '86900000000', NULL, 'ABERTA', now() - interval '3 days'),
  ('22222222-2222-2222-2222-222222222222', 'Auxiliar administrativo', 'Vaga para auxiliar administrativo com ensino médio completo.', 'EMPREGO', 'Teresina - PI', 'PRESENCIAL', 'rh@ficticia.com', NULL, NULL, 'ABERTA', now() - interval '5 days'),
  ('11111111-1111-1111-1111-111111111111', 'Oficina de currículo', 'Oficina presencial sobre como montar um bom currículo. Já aconteceu.', 'OFICINA', 'Parnaíba - PI', 'PRESENCIAL', 'maria@exemplo.com', NULL, NULL, 'ENCERRADA', now() - interval '10 days');