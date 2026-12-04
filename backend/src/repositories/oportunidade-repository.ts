import type {
  Area,
  Modalidade,
  Oportunidade,
  StatusOportunidade,
  TipoOportunidade,
} from '../domain/oportunidade.js'

export interface FiltroOportunidades {
  status: StatusOportunidade
  tipo?: TipoOportunidade
  area?: Area
  modalidade?: Modalidade
  busca?: string
}

// Dados para gravar uma oportunidade nova (id e datas são gerados pelo banco)
export type NovaOportunidade = Omit<Oportunidade, 'id' | 'criadoEm' | 'encerradoEm'>

// Campos que o publicador pode alterar na edição
export type DadosEditaveis = Omit<NovaOportunidade, 'publicadorId' | 'status'>

export interface OportunidadeRepository {
  listar(filtro: FiltroOportunidades): Promise<Oportunidade[]>
  listarPorPublicador(publicadorId: string): Promise<Oportunidade[]>
  buscarPorId(id: string): Promise<Oportunidade | null>
  criar(dados: NovaOportunidade): Promise<Oportunidade>
  atualizar(id: string, dados: DadosEditaveis): Promise<Oportunidade>
  encerrar(id: string, data: Date): Promise<Oportunidade>
}