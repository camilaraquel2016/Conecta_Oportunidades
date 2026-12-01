export const TIPOS_OPORTUNIDADE = ['EMPREGO', 'ESTAGIO', 'CURSO', 'OFICINA'] as const
export type TipoOportunidade = (typeof TIPOS_OPORTUNIDADE)[number]

export const MODALIDADES = ['PRESENCIAL', 'REMOTO', 'HIBRIDO'] as const
export type Modalidade = (typeof MODALIDADES)[number]

// Áreas de atuação (RN11). "OUTRAS" é para quem não se encaixa em nenhuma.
export const AREAS = [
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
  'OUTRAS',
] as const
export type Area = (typeof AREAS)[number]

export type StatusOportunidade = 'ABERTA' | 'ENCERRADA'

export interface Oportunidade {
  id: string
  publicadorId: string
  titulo: string
  descricao: string
  tipo: TipoOportunidade
  area: Area
  local: string | null
  modalidade: Modalidade | null
  contatoEmail: string | null
  contatoWhatsapp: string | null
  contatoLink: string | null
  status: StatusOportunidade
  criadoEm: Date
  encerradoEm: Date | null
}