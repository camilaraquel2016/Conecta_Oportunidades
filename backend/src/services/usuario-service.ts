import bcrypt from 'bcryptjs'
import type { UsuarioPublico } from '../domain/usuario.js'
import type { UsuarioRepository } from '../repositories/usuario-repository.js'
import { ConflitoError, ValidacaoError } from '../errors/erros.js'

export interface DadosCadastro {
  nome?: unknown
  email?: unknown
  senha?: unknown
}

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TAMANHO_MINIMO_SENHA = 8
const CUSTO_HASH = 10

export class UsuarioService {
  constructor(private readonly repositorio: UsuarioRepository) {}

  async cadastrar(dados: DadosCadastro): Promise<UsuarioPublico> {
    const nome = typeof dados.nome === 'string' ? dados.nome.trim() : ''
    const email = typeof dados.email === 'string' ? dados.email.trim().toLowerCase() : ''
    const senha = typeof dados.senha === 'string' ? dados.senha : ''

    if (nome.length < 2 || nome.length > 100) {
      throw new ValidacaoError('Nome deve ter entre 2 e 100 caracteres')
    }
    if (!FORMATO_EMAIL.test(email)) {
      throw new ValidacaoError('E-mail inválido')
    }
    // RN09: senha com no mínimo 8 caracteres
    if (senha.length < TAMANHO_MINIMO_SENHA) {
      throw new ValidacaoError(`A senha deve ter no mínimo ${TAMANHO_MINIMO_SENHA} caracteres`)
    }

    // RN09: e-mail único
    const existente = await this.repositorio.buscarPorEmail(email)
    if (existente) {
      throw new ConflitoError('E-mail já cadastrado')
    }

    // RN09: senha armazenada apenas como hash
    const senhaHash = await bcrypt.hash(senha, CUSTO_HASH)

    const usuario = await this.repositorio.criar({ nome, email, senhaHash })

    return { id: usuario.id, nome: usuario.nome, email: usuario.email }
  }
}