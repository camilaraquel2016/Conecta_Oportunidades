import { TIPOS_OPORTUNIDADE, type Oportunidade, type TipoOportunidade } from '../domain/oportunidade.js'
import type { OportunidadeRepository } from '../repositories/oportunidade-repository.js'
import { ValidacaoError } from '../errors/erros.js'

export interface FiltroVitrine {
  tipo?: string
  busca?: string
}

export class OportunidadeService {
  constructor(private readonly repositorio: OportunidadeRepository) {}

  async listarVitrine(filtro: FiltroVitrine): Promise<Oportunidade[]> {
    if (filtro.tipo !== undefined && !ehTipoValido(filtro.tipo)) {
      throw new ValidacaoError(`Tipo inválido. Use: ${TIPOS_OPORTUNIDADE.join(', ')}`)
    }

    const busca = filtro.busca?.trim()

    return this.repositorio.listar({
      status: 'ABERTA',
      tipo: filtro.tipo,
      busca: busca ? busca : undefined,
    })
  }
}

function ehTipoValido(tipo: string): tipo is TipoOportunidade {
  return (TIPOS_OPORTUNIDADE as readonly string[]).includes(tipo)
}