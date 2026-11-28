import type { Oportunidade } from '../domain/oportunidade.js'
import type { FiltroOportunidades, OportunidadeRepository } from './oportunidade-repository.js'

export class InMemoryOportunidadeRepository implements OportunidadeRepository {
  public oportunidades: Oportunidade[] = []

  async listar(filtro: FiltroOportunidades): Promise<Oportunidade[]> {
    return this.oportunidades
      .filter((op) => op.status === filtro.status)
      .filter((op) => (filtro.tipo ? op.tipo === filtro.tipo : true))
      .filter((op) =>
        filtro.busca ? op.titulo.toLowerCase().includes(filtro.busca.toLowerCase()) : true,
      )
      .sort((a, b) => b.criadoEm.getTime() - a.criadoEm.getTime())
  }
}