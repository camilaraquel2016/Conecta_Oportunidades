-- Adiciona a área de atuação às oportunidades (RN11)
-- Oportunidades que já existiam recebem "OUTRAS" para não ficarem sem área.
ALTER TABLE oportunidades
  ADD COLUMN area VARCHAR(30) NOT NULL DEFAULT 'OUTRAS'
  CHECK (area IN (
    'ADMINISTRACAO',
    'ATENDIMENTO_VENDAS',
    'TECNOLOGIA',
    'SAUDE',
    'EDUCACAO',
    'CONSTRUCAO_MANUTENCAO',
    'INDUSTRIA_PRODUCAO',
    'LOGISTICA_TRANSPORTE',
    'ALIMENTACAO',
    'BELEZA_ESTETICA',
    'COMUNICACAO_DESIGN',
    'FINANCAS_CONTABILIDADE',
    'LIMPEZA_SERVICOS_GERAIS',
    'AGRONEGOCIO',
    'ARTES_CULTURA',
    'OUTRAS'
  ));