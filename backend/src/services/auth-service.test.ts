import { beforeEach, describe, expect, it } from 'vitest'
import jwt from 'jsonwebtoken'
import { AuthService } from './auth-service.js'
import { UsuarioService } from './usuario-service.js'
import { InMemoryUsuarioRepository } from '../repositories/in-memory-usuario-repository.js'
import { NaoAutenticadoError } from '../errors/erros.js'

const SEGREDO_TESTE = 'segredo-apenas-para-testes'

describe('AuthService', () => {
  let repositorio: InMemoryUsuarioRepository
  let authService: AuthService
  let idUsuario: string

  beforeEach(async () => {
    repositorio = new InMemoryUsuarioRepository()
    authService = new AuthService(repositorio, SEGREDO_TESTE)

    const usuarioService = new UsuarioService(repositorio)
    const usuario = await usuarioService.cadastrar({
      nome: 'Ana Exemplo',
      email: 'ana@exemplo.com',
      senha: 'senha1234',
    })
    idUsuario = usuario.id
  })

  it('login correto devolve token com o id do usuário', async () => {
    const resultado = await authService.login({ email: 'ana@exemplo.com', senha: 'senha1234' })

    const conteudo = jwt.verify(resultado.token, SEGREDO_TESTE) as jwt.JwtPayload
    expect(conteudo.sub).toBe(idUsuario)
    expect(resultado.usuario.email).toBe('ana@exemplo.com')
    expect(resultado.usuario).not.toHaveProperty('senhaHash')
  })

  it('login aceita e-mail com letras maiúsculas', async () => {
    const resultado = await authService.login({ email: 'ANA@Exemplo.com', senha: 'senha1234' })

    expect(resultado.token).toBeDefined()
  })

  it('rejeita senha errada', async () => {
    await expect(
      authService.login({ email: 'ana@exemplo.com', senha: 'senha-errada' }),
    ).rejects.toThrow(NaoAutenticadoError)
  })

  it('rejeita e-mail não cadastrado com a mesma mensagem da senha errada', async () => {
    const promessa = authService.login({ email: 'naoexiste@exemplo.com', senha: 'senha1234' })

    await expect(promessa).rejects.toThrow('E-mail ou senha inválidos')
  })

  it('token assinado com outro segredo é inválido', async () => {
    const { token } = await authService.login({ email: 'ana@exemplo.com', senha: 'senha1234' })

    expect(() => jwt.verify(token, 'outro-segredo')).toThrow()
  })

  it('usuarioAtual devolve os dados sem a senha', async () => {
    const usuario = await authService.usuarioAtual(idUsuario)

    expect(usuario.nome).toBe('Ana Exemplo')
    expect(usuario).not.toHaveProperty('senhaHash')
  })
})