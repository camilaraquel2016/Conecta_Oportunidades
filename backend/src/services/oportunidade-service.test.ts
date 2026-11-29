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


describe('OportunidadeService.criar', () => {
  let repositorio: InMemoryOportunidadeRepository
  let service: OportunidadeService

  const PUBLICADOR = 'publicador-1'

  const dadosValidos = {
    titulo: 'Estágio em TI',
    descricao: 'Estágio para estudantes de tecnologia da informação.',
    tipo: 'ESTAGIO',
    contatoEmail: 'vagas@exemplo.com',
  }

  beforeEach(() => {
    repositorio = new InMemoryOportunidadeRepository()
    service = new OportunidadeService(repositorio)
  })

  it('cria oportunidade aberta ligada ao publicador', async () => {
    const criada = await service.criar(PUBLICADOR, dadosValidos)

    expect(criada.publicadorId).toBe(PUBLICADOR)
    expect(criada.status).toBe('ABERTA')
    expect(repositorio.oportunidades).toHaveLength(1)
  })

  it('campos opcionais vazios são gravados como null', async () => {
    const criada = await service.criar(PUBLICADOR, { ...dadosValidos, local: '   ', contatoLink: '' })

    expect(criada.local).toBeNull()
    expect(criada.contatoLink).toBeNull()
  })

  it('RN03 — rejeita título com menos de 5 caracteres', async () => {
    await expect(service.criar(PUBLICADOR, { ...dadosValidos, titulo: 'Vaga' })).rejects.toThrow(
      ValidacaoError,
    )
  })

  it('RN03 — rejeita descrição com menos de 20 caracteres', async () => {
    await expect(
      service.criar(PUBLICADOR, { ...dadosValidos, descricao: 'Muito curta' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN04 — rejeita tipo inválido', async () => {
    await expect(service.criar(PUBLICADOR, { ...dadosValidos, tipo: 'BANANA' })).rejects.toThrow(
      ValidacaoError,
    )
  })

  it('rejeita modalidade inválida', async () => {
    await expect(
      service.criar(PUBLICADOR, { ...dadosValidos, modalidade: 'A_DISTANCIA' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN05 — rejeita oportunidade sem nenhum contato', async () => {
    await expect(
      service.criar(PUBLICADOR, { ...dadosValidos, contatoEmail: undefined }),
    ).rejects.toThrow('Informe ao menos uma forma de contato')
  })

  it('RN05 — rejeita e-mail de contato inválido', async () => {
    await expect(
      service.criar(PUBLICADOR, { ...dadosValidos, contatoEmail: 'vagas.exemplo.com' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN05 — aceita WhatsApp com máscara e guarda só os dígitos', async () => {
    const criada = await service.criar(PUBLICADOR, {
      ...dadosValidos,
      contatoEmail: undefined,
      contatoWhatsapp: '(86) 90000-0000',
    })

    expect(criada.contatoWhatsapp).toBe('86900000000')
  })

  it('RN05 — rejeita WhatsApp sem DDD', async () => {
    await expect(
      service.criar(PUBLICADOR, { ...dadosValidos, contatoWhatsapp: '90000-0000' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN05 — rejeita link que não é https', async () => {
    await expect(
      service.criar(PUBLICADOR, { ...dadosValidos, contatoLink: 'http://exemplo.com' }),
    ).rejects.toThrow(ValidacaoError)
  })
})