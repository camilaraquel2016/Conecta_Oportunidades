import type { Pool } from 'pg'
import type { Usuario } from '../domain/usuario.js'
import type { NovoUsuario, UsuarioRepository } from './usuario-repository.js'
import { ConflitoError } from '../errors/erros.js'

const VIOLACAO_UNIQUE = '23505'

export class PostgresUsuarioRepository implements UsuarioRepository {
  constructor(private readonly pool: Pool) {}

  async buscarPorEmail(email: string): Promise<Usuario | null> {
    const resultado = await this.pool.query('SELECT * FROM usuarios WHERE email = $1', [email])
    const linha = resultado.rows[0]
    return linha ? paraUsuario(linha) : null
  }

  async criar(dados: NovoUsuario): Promise<Usuario> {
    try {
      const resultado = await this.pool.query(
        `INSERT INTO usuarios (nome, email, senha_hash)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [dados.nome, dados.email, dados.senhaHash],
      )
      return paraUsuario(resultado.rows[0])
    } catch (erro) {
      if ((erro as { code?: string }).code === VIOLACAO_UNIQUE) {
        throw new ConflitoError('E-mail já cadastrado')
      }
      throw erro
    }
  }

  async buscarPorId(id: string): Promise<Usuario | null> {
    const resultado = await this.pool.query('SELECT * FROM usuarios WHERE id = $1', [id])
    const linha = resultado.rows[0]
    return linha ? paraUsuario(linha) : null
  }
  
}



function paraUsuario(linha: any): Usuario {
  return {
    id: linha.id,
    nome: linha.nome,
    email: linha.email,
    senhaHash: linha.senha_hash,
  }
}