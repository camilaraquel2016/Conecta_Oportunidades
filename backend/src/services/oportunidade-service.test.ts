import { beforeEach, describe, expect, it } from 'vitest'
import { OportunidadeService } from './oportunidade-service.js'
import { InMemoryOportunidadeRepository } from '../repositories/in-memory-oportunidade-repository.js'
import { ValidacaoError } from '../errors/erros.js'
import type { Oportunidade } from '../domain/oportunidade.js'

function criarOportunidade(dados: Partial<Oportunidade>): Oportunidade {
  return {
    id: crypto.randomUUID(),
    publicadorId: 'publicador-1',
    titulo: 'Oportunidade de teste',
    descricao: 'Descrição de teste com mais de vinte caracteres.',
    tipo: 'EMPREGO',
    local: null,
    modalidade: null,
    contatoEmail: 'teste@exemplo.com',
    contatoWhatsapp: null,
    contatoLink: null,
    status: 'ABERTA',
    criadoEm: new Date(),
    encerradoEm: null,
    ...dados,
  }
}

describe('OportunidadeService.listarVitrine', () => {
  let repositorio: InMemoryOportunidadeRepository
  let service: OportunidadeService

  beforeEach(() => {
    repositorio = new InMemoryOportunidadeRepository()
    service = new OportunidadeService(repositorio)
  })

  it('RN06 — retorna apenas oportunidades abertas', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Aberta', status: 'ABERTA' }),
      criarOportunidade({ titulo: 'Encerrada', status: 'ENCERRADA' }),
    )

    const resultado = await service.listarVitrine({})

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.titulo).toBe('Aberta')
  })

  it('RN04 — rejeita tipo inválido com ValidacaoError', async () => {
    await expect(service.listarVitrine({ tipo: 'BANANA' })).rejects.toThrow(ValidacaoError)
  })

  it('RN10 — filtra por tipo', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Curso de Excel', tipo: 'CURSO' }),
      criarOportunidade({ titulo: 'Vaga de estágio', tipo: 'ESTAGIO' }),
    )

    const resultado = await service.listarVitrine({ tipo: 'CURSO' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.tipo).toBe('CURSO')
  })

  it('RN10 — busca ignora espaços nas pontas', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Estágio em TI' }),
      criarOportunidade({ titulo: 'Curso de Excel' }),
    )

    const resultado = await service.listarVitrine({ busca: '  estágio  ' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.titulo).toBe('Estágio em TI')
  })

  it('RN10 — busca só com espaços não filtra nada', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'A' }),
      criarOportunidade({ titulo: 'B' }),
    )

    const resultado = await service.listarVitrine({ busca: '   ' })

    expect(resultado).toHaveLength(2)
  })
})