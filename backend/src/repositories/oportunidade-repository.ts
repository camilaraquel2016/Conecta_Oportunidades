import type { Oportunidade, StatusOportunidade, TipoOportunidade } from '../domain/oportunidade.js'

export interface FiltroOportunidades {
  status: StatusOportunidade
  tipo?: TipoOportunidade
  busca?: string
}

export interface OportunidadeRepository {
  listar(filtro: FiltroOportunidades): Promise<Oportunidade[]>
}