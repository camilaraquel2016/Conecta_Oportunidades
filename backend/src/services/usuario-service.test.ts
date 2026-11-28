import { beforeEach, describe, expect, it } from 'vitest'
import bcrypt from 'bcryptjs'
import { UsuarioService } from './usuario-service.js'
import { InMemoryUsuarioRepository } from '../repositories/in-memory-usuario-repository.js'
import { ConflitoError, ValidacaoError } from '../errors/erros.js'

describe('UsuarioService.cadastrar', () => {
  let repositorio: InMemoryUsuarioRepository
  let service: UsuarioService

  beforeEach(() => {
    repositorio = new InMemoryUsuarioRepository()
    service = new UsuarioService(repositorio)
  })

  const dadosValidos = { nome: 'Ana Exemplo', email: 'ana@exemplo.com', senha: 'senha1234' }

  it('cadastra um usuário e não devolve a senha', async () => {
    const usuario = await service.cadastrar(dadosValidos)

    expect(usuario.id).toBeDefined()
    expect(usuario.email).toBe('ana@exemplo.com')
    expect(usuario).not.toHaveProperty('senhaHash')
    expect(usuario).not.toHaveProperty('senha')
  })

  it('RN09 — guarda a senha apenas como hash', async () => {
    await service.cadastrar(dadosValidos)

    const salvo = repositorio.usuarios[0]
    expect(salvo?.senhaHash).not.toBe('senha1234')
    expect(await bcrypt.compare('senha1234', salvo!.senhaHash)).toBe(true)
  })

  it('RN09 — rejeita e-mail já cadastrado', async () => {
    await service.cadastrar(dadosValidos)

    await expect(service.cadastrar(dadosValidos)).rejects.toThrow(ConflitoError)
  })

  it('RN09 — e-mail repetido com letras maiúsculas também é rejeitado', async () => {
    await service.cadastrar(dadosValidos)

    await expect(
      service.cadastrar({ ...dadosValidos, email: 'ANA@Exemplo.com' }),
    ).rejects.toThrow(ConflitoError)
  })

  it('RN09 — rejeita senha com menos de 8 caracteres', async () => {
    await expect(
      service.cadastrar({ ...dadosValidos, senha: '1234567' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('rejeita e-mail em formato inválido', async () => {
    await expect(
      service.cadastrar({ ...dadosValidos, email: 'ana.exemplo.com' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('rejeita nome vazio', async () => {
    await expect(service.cadastrar({ ...dadosValidos, nome: '   ' })).rejects.toThrow(
      ValidacaoError,
    )
  })
})