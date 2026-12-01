export type TipoOportunidade = 'EMPREGO' | 'ESTAGIO' | 'CURSO' | 'OFICINA'
export type Modalidade = 'PRESENCIAL' | 'REMOTO' | 'HIBRIDO'
export type Area =
  | 'ADMINISTRACAO'
  | 'ATENDIMENTO_VENDAS'
  | 'TECNOLOGIA'
  | 'SAUDE'
  | 'EDUCACAO'
  | 'CONSTRUCAO_MANUTENCAO'
  | 'INDUSTRIA_PRODUCAO'
  | 'LOGISTICA_TRANSPORTE'
  | 'ALIMENTACAO'
  | 'BELEZA_ESTETICA'
  | 'COMUNICACAO_DESIGN'
  | 'FINANCAS_CONTABILIDADE'
  | 'LIMPEZA_SERVICOS_GERAIS'
  | 'AGRONEGOCIO'
  | 'ARTES_CULTURA'
  | 'OUTRAS'
export type StatusOportunidade = 'ABERTA' | 'ENCERRADA'

// Mesmo formato que o back-end devolve (as datas chegam como texto no JSON)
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
  criadoEm: string
  encerradoEm: string | null
}

// Dados enviados ao criar ou editar uma oportunidade
export interface DadosOportunidade {
  titulo: string
  descricao: string
  tipo: TipoOportunidade | ''
  area: Area | ''
  local: string
  modalidade: Modalidade | ''
  contatoEmail: string
  contatoWhatsapp: string
  contatoLink: string
}

export interface Usuario {
  id: string
  nome: string
  email: string
}

export const TIPOS: { valor: TipoOportunidade; rotulo: string; plural: string }[] = [
  { valor: 'EMPREGO', rotulo: 'Emprego', plural: 'Empregos' },
  { valor: 'ESTAGIO', rotulo: 'Estágio', plural: 'Estágios' },
  { valor: 'CURSO', rotulo: 'Curso', plural: 'Cursos' },
  { valor: 'OFICINA', rotulo: 'Oficina', plural: 'Oficinas' },
]

// "Outras áreas" fica por último de propósito
export const AREAS: { valor: Area; rotulo: string }[] = [
  { valor: 'ADMINISTRACAO', rotulo: 'Administração e Escritório' },
  { valor: 'AGRONEGOCIO', rotulo: 'Agronegócio' },
  { valor: 'ALIMENTACAO', rotulo: 'Alimentação e Gastronomia' },
  { valor: 'ARTES_CULTURA', rotulo: 'Artes e Cultura' },
  { valor: 'ATENDIMENTO_VENDAS', rotulo: 'Atendimento e Vendas' },
  { valor: 'BELEZA_ESTETICA', rotulo: 'Beleza e Estética' },
  { valor: 'COMUNICACAO_DESIGN', rotulo: 'Comunicação, Marketing e Design' },
  { valor: 'CONSTRUCAO_MANUTENCAO', rotulo: 'Construção e Manutenção' },
  { valor: 'EDUCACAO', rotulo: 'Educação' },
  { valor: 'FINANCAS_CONTABILIDADE', rotulo: 'Finanças e Contabilidade' },
  { valor: 'INDUSTRIA_PRODUCAO', rotulo: 'Indústria e Produção' },
  { valor: 'LIMPEZA_SERVICOS_GERAIS', rotulo: 'Limpeza e Serviços Gerais' },
  { valor: 'LOGISTICA_TRANSPORTE', rotulo: 'Logística e Transporte' },
  { valor: 'SAUDE', rotulo: 'Saúde' },
  { valor: 'TECNOLOGIA', rotulo: 'Tecnologia da Informação' },
  { valor: 'OUTRAS', rotulo: 'Outras áreas' },
]

export const MODALIDADES: { valor: Modalidade; rotulo: string }[] = [
  { valor: 'PRESENCIAL', rotulo: 'Presencial' },
  { valor: 'REMOTO', rotulo: 'Remoto' },
  { valor: 'HIBRIDO', rotulo: 'Híbrido' },
]

export function rotuloDoTipo(tipo: TipoOportunidade): string {
  return TIPOS.find((t) => t.valor === tipo)?.rotulo ?? tipo
}

export function rotuloDaModalidade(modalidade: Modalidade): string {
  return MODALIDADES.find((m) => m.valor === modalidade)?.rotulo ?? modalidade
}

export function rotuloDaArea(area: Area): string {
  return AREAS.find((a) => a.valor === area)?.rotulo ?? area
}
