import type { Pool } from 'pg'
import type { Oportunidade } from '../domain/oportunidade.js'
import type { FiltroOportunidades, OportunidadeRepository } from './oportunidade-repository.js'

export class PostgresOportunidadeRepository implements OportunidadeRepository {
  constructor(private readonly pool: Pool) {}

  async listar(filtro: FiltroOportunidades): Promise<Oportunidade[]> {
    const resultado = await this.pool.query(
      `SELECT * FROM oportunidades
       WHERE status = $1
         AND ($2::varchar IS NULL OR tipo = $2)
         AND ($3::varchar IS NULL OR titulo ILIKE '%' || $3 || '%')
       ORDER BY criado_em DESC`,
      [filtro.status, filtro.tipo ?? null, filtro.busca ?? null],
    )

    return resultado.rows.map(paraOportunidade)
  }
}

function paraOportunidade(linha: any): Oportunidade {
  return {
    id: linha.id,
    publicadorId: linha.publicador_id,
    titulo: linha.titulo,
    descricao: linha.descricao,
    tipo: linha.tipo,
    local: linha.local,
    modalidade: linha.modalidade,
    contatoEmail: linha.contato_email,
    contatoWhatsapp: linha.contato_whatsapp,
    contatoLink: linha.contato_link,
    status: linha.status,
    criadoEm: linha.criado_em,
    encerradoEm: linha.encerrado_em,
  }
}