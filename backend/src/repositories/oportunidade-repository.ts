import type { Oportunidade, StatusOportunidade, TipoOportunidade } from '../domain/oportunidade.js'

export interface FiltroOportunidades {
  status: StatusOportunidade
  tipo?: TipoOportunidade
  busca?: string
}

export type NovaOportunidade = Omit<Oportunidade, 'id' | 'criadoEm' | 'encerradoEm'>

export interface OportunidadeRepository {
  listar(filtro: FiltroOportunidades): Promise<Oportunidade[]>
  criar(dados: NovaOportunidade): Promise<Oportunidade>
}