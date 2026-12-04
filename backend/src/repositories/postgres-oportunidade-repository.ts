import type { Pool } from 'pg'
import type { Oportunidade } from '../domain/oportunidade.js'
import type {
  DadosEditaveis,
  FiltroOportunidades,
  NovaOportunidade,
  OportunidadeRepository,
} from './oportunidade-repository.js'

// Formato de um UUID, para não mandar ao banco um id que ele não entende
const FORMATO_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export class PostgresOportunidadeRepository implements OportunidadeRepository {
  constructor(private readonly pool: Pool) {}

  async listar(filtro: FiltroOportunidades): Promise<Oportunidade[]> {
    const resultado = await this.pool.query(
      `SELECT * FROM oportunidades
       WHERE status = $1
         AND ($2::varchar IS NULL OR tipo = $2)
         AND ($3::varchar IS NULL OR area = $3)
         AND ($4::varchar IS NULL OR modalidade = $4)
         AND ($5::varchar IS NULL OR titulo ILIKE '%' || $5 || '%')
       ORDER BY criado_em DESC`,
      [
        filtro.status,
        filtro.tipo ?? null,
        filtro.area ?? null,
        filtro.modalidade ?? null,
        filtro.busca ?? null,
      ],
    )

    return resultado.rows.map(paraOportunidade)
  }

  async listarPorPublicador(publicadorId: string): Promise<Oportunidade[]> {
    const resultado = await this.pool.query(
      `SELECT * FROM oportunidades
       WHERE publicador_id = $1
       ORDER BY criado_em DESC`,
      [publicadorId],
    )

    return resultado.rows.map(paraOportunidade)
  }

  async buscarPorId(id: string): Promise<Oportunidade | null> {
    if (!FORMATO_UUID.test(id)) {
      return null
    }

    const resultado = await this.pool.query('SELECT * FROM oportunidades WHERE id = $1', [id])
    const linha = resultado.rows[0]
    return linha ? paraOportunidade(linha) : null
  }

  async criar(dados: NovaOportunidade): Promise<Oportunidade> {
    const resultado = await this.pool.query(
      `INSERT INTO oportunidades (
         publicador_id, titulo, descricao, tipo, local, modalidade,
         contato_email, contato_whatsapp, contato_link, status, area
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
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
        dados.area,
      ],
    )

    return paraOportunidade(resultado.rows[0])
  }

  async atualizar(id: string, dados: DadosEditaveis): Promise<Oportunidade> {
    const resultado = await this.pool.query(
      `UPDATE oportunidades SET
         titulo = $2,
         descricao = $3,
         tipo = $4,
         local = $5,
         modalidade = $6,
         contato_email = $7,
         contato_whatsapp = $8,
         contato_link = $9,
         area = $10
       WHERE id = $1
       RETURNING *`,
      [
        id,
        dados.titulo,
        dados.descricao,
        dados.tipo,
        dados.local,
        dados.modalidade,
        dados.contatoEmail,
        dados.contatoWhatsapp,
        dados.contatoLink,
        dados.area,
      ],
    )

    return paraOportunidade(resultado.rows[0])
  }

  async encerrar(id: string, data: Date): Promise<Oportunidade> {
    const resultado = await this.pool.query(
      `UPDATE oportunidades
       SET status = 'ENCERRADA', encerrado_em = $2
       WHERE id = $1
       RETURNING *`,
      [id, data],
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
    area: linha.area,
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