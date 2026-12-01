import { requisitar } from './cliente'
import type { Usuario } from '../tipos'

interface RespostaLogin {
  token: string
  usuario: Usuario
}

export function fazerLogin(email: string, senha: string) {
  return requisitar<RespostaLogin>('/auth/login', { metodo: 'POST', corpo: { email, senha } })
}

export function cadastrarUsuario(nome: string, email: string, senha: string) {
  return requisitar<Usuario>('/usuarios', { metodo: 'POST', corpo: { nome, email, senha } })
}

export function buscarUsuarioAtual(token: string) {
  return requisitar<Usuario>('/auth/me', { token })
}
