import { beforeEach, describe, expect, it } from 'vitest'
import { OportunidadeService } from './oportunidade-service.js'
import { InMemoryOportunidadeRepository } from '../repositories/in-memory-oportunidade-repository.js'
import {
  ConflitoError,
  NaoEncontradoError,
  ProibidoError,
  ValidacaoError,
} from '../errors/erros.js'
import type { Oportunidade } from '../domain/oportunidade.js'

function criarOportunidade(dados: Partial<Oportunidade>): Oportunidade {
  return {
    id: crypto.randomUUID(),
    publicadorId: 'publicador-1',
    titulo: 'Oportunidade de teste',
    descricao: 'Descrição de teste com mais de vinte caracteres.',
    tipo: 'EMPREGO',
    area: 'ADMINISTRACAO',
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
    area: 'TECNOLOGIA',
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

describe('OportunidadeService — detalhe, minhas, editar e encerrar', () => {
  let repositorio: InMemoryOportunidadeRepository
  let service: OportunidadeService

  const DONO = 'publicador-dono'
  const OUTRO = 'publicador-outro'

  const dadosValidos = {
    titulo: 'Estágio em TI',
    descricao: 'Estágio para estudantes de tecnologia da informação.',
    tipo: 'ESTAGIO',
    area: 'TECNOLOGIA',
    contatoEmail: 'vagas@exemplo.com',
  }

  beforeEach(() => {
    repositorio = new InMemoryOportunidadeRepository()
    service = new OportunidadeService(repositorio)
  })

  it('detalhe público devolve oportunidade aberta', async () => {
    const criada = await service.criar(DONO, dadosValidos)

    const encontrada = await service.buscarPublica(criada.id)

    expect(encontrada.titulo).toBe('Estágio em TI')
  })

  it('detalhe público de oportunidade inexistente dá NaoEncontradoError', async () => {
    await expect(service.buscarPublica('id-que-nao-existe')).rejects.toThrow(NaoEncontradoError)
  })

  it('RN06 — detalhe público não mostra oportunidade encerrada', async () => {
    const criada = await service.criar(DONO, dadosValidos)
    await service.encerrar(criada.id, DONO)

    await expect(service.buscarPublica(criada.id)).rejects.toThrow(NaoEncontradoError)
  })

  it('minhas oportunidades lista só as do publicador, inclusive encerradas', async () => {
    const minha = await service.criar(DONO, dadosValidos)
    await service.criar(OUTRO, { ...dadosValidos, titulo: 'Vaga de outra pessoa' })
    await service.encerrar(minha.id, DONO)

    const minhas = await service.listarDoPublicador(DONO)

    expect(minhas).toHaveLength(1)
    expect(minhas[0]?.status).toBe('ENCERRADA')
  })

  it('o dono edita a própria oportunidade', async () => {
    const criada = await service.criar(DONO, dadosValidos)

    const editada = await service.editar(criada.id, DONO, {
      ...dadosValidos,
      titulo: 'Estágio em TI — vagas ampliadas',
    })

    expect(editada.titulo).toBe('Estágio em TI — vagas ampliadas')
  })

  it('RN02 — outro usuário não pode editar', async () => {
    const criada = await service.criar(DONO, dadosValidos)

    await expect(service.editar(criada.id, OUTRO, dadosValidos)).rejects.toThrow(ProibidoError)
  })

  it('RN02 — outro usuário não pode encerrar', async () => {
    const criada = await service.criar(DONO, dadosValidos)

    await expect(service.encerrar(criada.id, OUTRO)).rejects.toThrow(ProibidoError)
  })

  it('RN03 a RN05 também valem na edição', async () => {
    const criada = await service.criar(DONO, dadosValidos)

    await expect(
      service.editar(criada.id, DONO, { ...dadosValidos, titulo: 'Oi' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN07 — encerrar muda o status e registra a data, sem apagar', async () => {
    const criada = await service.criar(DONO, dadosValidos)

    const encerrada = await service.encerrar(criada.id, DONO)

    expect(encerrada.status).toBe('ENCERRADA')
    expect(encerrada.encerradoEm).toBeInstanceOf(Date)
    expect(repositorio.oportunidades).toHaveLength(1)
  })

  it('RN07 — não é possível encerrar duas vezes', async () => {
    const criada = await service.criar(DONO, dadosValidos)
    await service.encerrar(criada.id, DONO)

    await expect(service.encerrar(criada.id, DONO)).rejects.toThrow(ConflitoError)
  })

  it('RN08 — oportunidade encerrada não pode ser editada', async () => {
    const criada = await service.criar(DONO, dadosValidos)
    await service.encerrar(criada.id, DONO)

    await expect(service.editar(criada.id, DONO, dadosValidos)).rejects.toThrow(ConflitoError)
  })

  it('editar oportunidade inexistente dá NaoEncontradoError', async () => {
    await expect(service.editar('id-que-nao-existe', DONO, dadosValidos)).rejects.toThrow(
      NaoEncontradoError,
    )
  })
})

describe('OportunidadeService — área de atuação', () => {
  let repositorio: InMemoryOportunidadeRepository
  let service: OportunidadeService

  const dadosValidos = {
    titulo: 'Auxiliar administrativo',
    descricao: 'Vaga para auxiliar administrativo com ensino médio completo.',
    tipo: 'EMPREGO',
    area: 'ADMINISTRACAO',
    contatoEmail: 'rh@exemplo.com',
  }

  beforeEach(() => {
    repositorio = new InMemoryOportunidadeRepository()
    service = new OportunidadeService(repositorio)
  })

  it('RN11 — grava a área informada', async () => {
    const criada = await service.criar('publicador-1', dadosValidos)

    expect(criada.area).toBe('ADMINISTRACAO')
  })

  it('RN11 — rejeita oportunidade sem área', async () => {
    await expect(
      service.criar('publicador-1', { ...dadosValidos, area: undefined }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN11 — rejeita área fora da lista', async () => {
    await expect(
      service.criar('publicador-1', { ...dadosValidos, area: 'ASTRONAUTA' }),
    ).rejects.toThrow(ValidacaoError)
  })

  it('RN11 — aceita "Outras áreas" para quem não se encaixa em nenhuma', async () => {
    const criada = await service.criar('publicador-1', { ...dadosValidos, area: 'OUTRAS' })

    expect(criada.area).toBe('OUTRAS')
  })

  it('RN10 — filtra a vitrine por área', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Recepcionista', area: 'ADMINISTRACAO' }),
      criarOportunidade({ titulo: 'Programador', area: 'TECNOLOGIA' }),
    )

    const resultado = await service.listarVitrine({ area: 'TECNOLOGIA' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.titulo).toBe('Programador')
  })

  it('RN10 — combina filtro de tipo e de área', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Emprego em TI', tipo: 'EMPREGO', area: 'TECNOLOGIA' }),
      criarOportunidade({ titulo: 'Curso de TI', tipo: 'CURSO', area: 'TECNOLOGIA' }),
      criarOportunidade({ titulo: 'Emprego administrativo', tipo: 'EMPREGO', area: 'ADMINISTRACAO' }),
    )

    const resultado = await service.listarVitrine({ tipo: 'EMPREGO', area: 'TECNOLOGIA' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.titulo).toBe('Emprego em TI')
  })

  it('RN11 — rejeita filtro com área inválida', async () => {
    await expect(service.listarVitrine({ area: 'ASTRONAUTA' })).rejects.toThrow(ValidacaoError)
  })
})
describe('OportunidadeService — filtro por modalidade', () => {
  let repositorio: InMemoryOportunidadeRepository
  let service: OportunidadeService

  beforeEach(() => {
    repositorio = new InMemoryOportunidadeRepository()
    service = new OportunidadeService(repositorio)
  })

  it('RN10 — filtra a vitrine por modalidade', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Vaga remota', modalidade: 'REMOTO' }),
      criarOportunidade({ titulo: 'Vaga presencial', modalidade: 'PRESENCIAL' }),
      criarOportunidade({ titulo: 'Vaga sem modalidade', modalidade: null }),
    )

    const resultado = await service.listarVitrine({ modalidade: 'REMOTO' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.titulo).toBe('Vaga remota')
  })

  it('RN10 — combina modalidade com tipo e área', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Alvo', tipo: 'EMPREGO', area: 'TECNOLOGIA', modalidade: 'HIBRIDO' }),
      criarOportunidade({ titulo: 'Outro tipo', tipo: 'CURSO', area: 'TECNOLOGIA', modalidade: 'HIBRIDO' }),
      criarOportunidade({ titulo: 'Outra área', tipo: 'EMPREGO', area: 'SAUDE', modalidade: 'HIBRIDO' }),
      criarOportunidade({ titulo: 'Outra modalidade', tipo: 'EMPREGO', area: 'TECNOLOGIA', modalidade: 'REMOTO' }),
    )

    const resultado = await service.listarVitrine({
      tipo: 'EMPREGO',
      area: 'TECNOLOGIA',
      modalidade: 'HIBRIDO',
    })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]?.titulo).toBe('Alvo')
  })

  it('RN06 — filtro por modalidade não traz oportunidades encerradas', async () => {
    repositorio.oportunidades.push(
      criarOportunidade({ titulo: 'Aberta', modalidade: 'REMOTO' }),
      criarOportunidade({ titulo: 'Encerrada', modalidade: 'REMOTO', status: 'ENCERRADA' }),
    )

    const resultado = await service.listarVitrine({ modalidade: 'REMOTO' })

    expect(resultado.map((op) => op.titulo)).toEqual(['Aberta'])
  })

  it('RN10 — rejeita filtro com modalidade inválida', async () => {
    await expect(service.listarVitrine({ modalidade: 'LUA' })).rejects.toThrow(ValidacaoError)
  })
})
