import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import type { UsuarioPublico } from '../domain/usuario.js'
import type { UsuarioRepository } from '../repositories/usuario-repository.js'
import { NaoAutenticadoError } from '../errors/erros.js'

export interface DadosLogin {
  email?: unknown
  senha?: unknown
}

export interface ResultadoLogin {
  token: string
  usuario: UsuarioPublico
}

const MENSAGEM_CREDENCIAIS_INVALIDAS = 'E-mail ou senha inválidos'

export class AuthService {
  constructor(
    private readonly repositorio: UsuarioRepository,
    private readonly segredoJwt: string,
    private readonly expiracao: string = '2h',
  ) {}

  async login(dados: DadosLogin): Promise<ResultadoLogin> {
    const email = typeof dados.email === 'string' ? dados.email.trim().toLowerCase() : ''
    const senha = typeof dados.senha === 'string' ? dados.senha : ''

    const usuario = await this.repositorio.buscarPorEmail(email)
    if (!usuario) {
      throw new NaoAutenticadoError(MENSAGEM_CREDENCIAIS_INVALIDAS)
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senhaHash)
    if (!senhaCorreta) {
      throw new NaoAutenticadoError(MENSAGEM_CREDENCIAIS_INVALIDAS)
    }

    const token = jwt.sign({}, this.segredoJwt, {
      subject: usuario.id,
      expiresIn: this.expiracao as jwt.SignOptions['expiresIn'],
    })

    return {
      token,
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
    }
  }

  async usuarioAtual(id: string): Promise<UsuarioPublico> {
    const usuario = await this.repositorio.buscarPorId(id)
    if (!usuario) {
      throw new NaoAutenticadoError('Usuário não encontrado')
    }

    return { id: usuario.id, nome: usuario.nome, email: usuario.email }
  }
}