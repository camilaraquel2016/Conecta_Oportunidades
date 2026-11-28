CREATE TABLE usuarios (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome        VARCHAR(100) NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  senha_hash  VARCHAR(255) NOT NULL
);

CREATE TABLE oportunidades (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  publicador_id     UUID NOT NULL REFERENCES usuarios(id),
  titulo            VARCHAR(100) NOT NULL,
  descricao         TEXT NOT NULL,
  tipo              VARCHAR(20) NOT NULL
                    CHECK (tipo IN ('EMPREGO', 'ESTAGIO', 'CURSO', 'OFICINA')),
  local             VARCHAR(100),
  modalidade        VARCHAR(20)
                    CHECK (modalidade IN ('PRESENCIAL', 'REMOTO', 'HIBRIDO')),
  contato_email     VARCHAR(255),
  contato_whatsapp  VARCHAR(20),
  contato_link      VARCHAR(500),
  status            VARCHAR(20) NOT NULL DEFAULT 'ABERTA'
                    CHECK (status IN ('ABERTA', 'ENCERRADA')),
  criado_em         TIMESTAMPTZ NOT NULL DEFAULT now(),
  encerrado_em      TIMESTAMPTZ,

  CONSTRAINT pelo_menos_um_contato CHECK (
    contato_email IS NOT NULL OR contato_whatsapp IS NOT NULL OR contato_link IS NOT NULL
  )
);