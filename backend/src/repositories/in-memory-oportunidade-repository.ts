import type { Oportunidade } from '../domain/oportunidade.js'
import type {
  DadosEditaveis,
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
      .filter((op) => (filtro.area ? op.area === filtro.area : true))
      .filter((op) => (filtro.modalidade ? op.modalidade === filtro.modalidade : true))
      .filter((op) =>
        filtro.busca ? op.titulo.toLowerCase().includes(filtro.busca.toLowerCase()) : true,
      )
      .sort((a, b) => b.criadoEm.getTime() - a.criadoEm.getTime())
  }

  async listarPorPublicador(publicadorId: string): Promise<Oportunidade[]> {
    return this.oportunidades
      .filter((op) => op.publicadorId === publicadorId)
      .sort((a, b) => b.criadoEm.getTime() - a.criadoEm.getTime())
  }

  async buscarPorId(id: string): Promise<Oportunidade | null> {
    return this.oportunidades.find((op) => op.id === id) ?? null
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

  async atualizar(id: string, dados: DadosEditaveis): Promise<Oportunidade> {
    const oportunidade = this.buscarOuFalhar(id)
    Object.assign(oportunidade, dados)
    return oportunidade
  }

  async encerrar(id: string, data: Date): Promise<Oportunidade> {
    const oportunidade = this.buscarOuFalhar(id)
    oportunidade.status = 'ENCERRADA'
    oportunidade.encerradoEm = data
    return oportunidade
  }

  private buscarOuFalhar(id: string): Oportunidade {
    const oportunidade = this.oportunidades.find((op) => op.id === id)
    if (!oportunidade) {
      throw new Error(`Oportunidade ${id} não existe no repositório em memória`)
    }
    return oportunidade
  }
}