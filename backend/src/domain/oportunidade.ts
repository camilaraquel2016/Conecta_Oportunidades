export const TIPOS_OPORTUNIDADE = ['EMPREGO', 'ESTAGIO', 'CURSO', 'OFICINA'] as const
export type TipoOportunidade = (typeof TIPOS_OPORTUNIDADE)[number]

export const MODALIDADES = ['PRESENCIAL', 'REMOTO', 'HIBRIDO'] as const
export type Modalidade = (typeof MODALIDADES)[number]

export type StatusOportunidade = 'ABERTA' | 'ENCERRADA'

export interface Oportunidade {
  id: string
  publicadorId: string
  titulo: string
  descricao: string
  tipo: TipoOportunidade
  local: string | null
  modalidade: Modalidade | null
  contatoEmail: string | null
  contatoWhatsapp: string | null
  contatoLink: string | null
  status: StatusOportunidade
  criadoEm: Date
  encerradoEm: Date | null
}