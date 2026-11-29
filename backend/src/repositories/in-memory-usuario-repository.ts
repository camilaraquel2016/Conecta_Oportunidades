import type { Usuario } from '../domain/usuario.js'
import type { NovoUsuario, UsuarioRepository } from './usuario-repository.js'

export class InMemoryUsuarioRepository implements UsuarioRepository {
  public usuarios: Usuario[] = []

  async buscarPorEmail(email: string): Promise<Usuario | null> {
    return this.usuarios.find((u) => u.email === email) ?? null
  }

  async criar(dados: NovoUsuario): Promise<Usuario> {
    const usuario: Usuario = { id: crypto.randomUUID(), ...dados }
    this.usuarios.push(usuario)
    return usuario
  }

  async buscarPorId(id: string): Promise<Usuario | null> {
    return this.usuarios.find((u) => u.id === id) ?? null
  }
}