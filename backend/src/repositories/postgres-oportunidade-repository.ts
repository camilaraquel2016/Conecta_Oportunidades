import type { Pool } from 'pg'
import type { Oportunidade } from '../domain/oportunidade.js'
import type {
  FiltroOportunidades,
  NovaOportunidade,
  OportunidadeRepository,
} from './oportunidade-repository.js'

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

  async criar(dados: NovaOportunidade): Promise<Oportunidade> {
    const resultado = await this.pool.query(
      `INSERT INTO oportunidades (
         publicador_id, titulo, descricao, tipo, local, modalidade,
         contato_email, contato_whatsapp, contato_link, status
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        dados.publicadorId,
        dados.titulo,
        dados.descricao,
        dados.tipo,
        dados.local,
        dados.modalidade,
        dados.contatoEmail,
        dados.contatoWhatsapp,
        dados.contatoLink,
        dados.status,
      ],
    )

    return paraOportunidade(resultado.rows[0])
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