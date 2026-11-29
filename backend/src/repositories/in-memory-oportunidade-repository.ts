import type { Oportunidade } from '../domain/oportunidade.js'
import type {
  FiltroOportunidades,
  NovaOportunidade,
  OportunidadeRepository,
} from './oportunidade-repository.js'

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

  async criar(dados: NovaOportunidade): Promise<Oportunidade> {
    const oportunidade: Oportunidade = {
      ...dados,
      id: crypto.randomUUID(),
      criadoEm: new Date(),
      encerradoEm: null,
    }
    this.oportunidades.push(oportunidade)
    return oportunidade
  }
}