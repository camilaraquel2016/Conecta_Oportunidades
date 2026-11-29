import type { Usuario } from '../domain/usuario.js'

export interface NovoUsuario {
  nome: string
  email: string
  senhaHash: string
}

export interface UsuarioRepository {
  buscarPorEmail(email: string): Promise<Usuario | null>
  criar(dados: NovoUsuario): Promise<Usuario>
  buscarPorId(id: string): Promise<Usuario | null>
}