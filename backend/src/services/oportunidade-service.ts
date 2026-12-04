import {
  AREAS,
  MODALIDADES,
  TIPOS_OPORTUNIDADE,
  type Area,
  type Modalidade,
  type Oportunidade,
  type TipoOportunidade,
} from '../domain/oportunidade.js'

import type {
  DadosEditaveis,
  OportunidadeRepository,
} from '../repositories/oportunidade-repository.js'

import {
  ConflitoError,
  NaoEncontradoError,
  ProibidoError,
  ValidacaoError,
} from '../errors/erros.js'

export interface FiltroVitrine {
  tipo?: string
  area?: string
  modalidade?: string
  busca?: string
}

export interface DadosOportunidade {
  titulo?: unknown
  descricao?: unknown
  tipo?: unknown
  area?: unknown
  local?: unknown
  modalidade?: unknown
  contatoEmail?: unknown
  contatoWhatsapp?: unknown
  contatoLink?: unknown
}

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MENSAGEM_NAO_ENCONTRADA = 'Oportunidade não encontrada'

export class OportunidadeService {
  constructor(private readonly repositorio: OportunidadeRepository) {}

  // RN06: a vitrine pública mostra apenas oportunidades abertas
  // RN10: filtro por tipo, por área e por modalidade, busca no título, mais recentes primeiro
  async listarVitrine(filtro: FiltroVitrine): Promise<Oportunidade[]> {
    if (filtro.tipo !== undefined && !ehTipoValido(filtro.tipo)) {
      // RN04: tipo deve ser um dos tipos permitidos
      throw new ValidacaoError(`Tipo inválido. Use: ${TIPOS_OPORTUNIDADE.join(', ')}`)
    }
    if (filtro.area !== undefined && !ehAreaValida(filtro.area)) {
      // RN11: área deve ser uma das áreas permitidas
      throw new ValidacaoError(`Área inválida. Use: ${AREAS.join(', ')}`)
    }
    if (filtro.modalidade !== undefined && !ehModalidadeValida(filtro.modalidade)) {
      // RN10: modalidade do filtro deve ser uma das modalidades permitidas
      throw new ValidacaoError(`Modalidade inválida. Use: ${MODALIDADES.join(', ')}`)
    }

    const busca = filtro.busca?.trim()

    return this.repositorio.listar({
      status: 'ABERTA',
      tipo: filtro.tipo,
      area: filtro.area,
      modalidade: filtro.modalidade,
      busca: busca ? busca : undefined,
    })
  }

  async buscarPublica(id: string): Promise<Oportunidade> {
    const oportunidade = await this.repositorio.buscarPorId(id)

    if (!oportunidade || oportunidade.status !== 'ABERTA') {
      throw new NaoEncontradoError(MENSAGEM_NAO_ENCONTRADA)
    }

    return oportunidade
  }

  // Área do publicador: todas as suas oportunidades, abertas e encerradas
  async listarDoPublicador(publicadorId: string): Promise<Oportunidade[]> {
    return this.repositorio.listarPorPublicador(publicadorId)
  }

  async criar(publicadorId: string, dados: DadosOportunidade): Promise<Oportunidade> {
    const validados = validarDados(dados)

    return this.repositorio.criar({
      ...validados,
      publicadorId,
      status: 'ABERTA',
    })
  }

  async editar(id: string, usuarioId: string, dados: DadosOportunidade): Promise<Oportunidade> {
    const oportunidade = await this.buscarDoPublicador(id, usuarioId)

    // RN08: oportunidade encerrada não pode ser editada
    if (oportunidade.status === 'ENCERRADA') {
      throw new ConflitoError('Oportunidade encerrada não pode ser editada')
    }

    const validados = validarDados(dados)

    return this.repositorio.atualizar(id, validados)
  }

  // RN07: encerrar não apaga; muda o status e registra a data. Não há reabertura.
  async encerrar(id: string, usuarioId: string): Promise<Oportunidade> {
    const oportunidade = await this.buscarDoPublicador(id, usuarioId)

    if (oportunidade.status === 'ENCERRADA') {
      throw new ConflitoError('Oportunidade já está encerrada')
    }

    return this.repositorio.encerrar(id, new Date())
  }

  // Busca a oportunidade e garante que ela pertence ao usuário (RN02)
  private async buscarDoPublicador(id: string, usuarioId: string): Promise<Oportunidade> {
    const oportunidade = await this.repositorio.buscarPorId(id)

    if (!oportunidade) {
      throw new NaoEncontradoError(MENSAGEM_NAO_ENCONTRADA)
    }

    // RN02: só o publicador pode alterar ou encerrar a própria oportunidade
    if (oportunidade.publicadorId !== usuarioId) {
      throw new ProibidoError('Você só pode alterar as suas próprias oportunidades')
    }

    return oportunidade
  }
}

// Valida e limpa os dados enviados na criação e na edição (RN03, RN04, RN05)
function validarDados(dados: DadosOportunidade): DadosEditaveis {
  const titulo = textoOuVazio(dados.titulo)
  const descricao = textoOuVazio(dados.descricao)
  const tipo = textoOuVazio(dados.tipo)
  const area = textoOuVazio(dados.area)
  const local = textoOuNulo(dados.local)
  const modalidade = textoOuNulo(dados.modalidade)
  const contatoEmail = textoOuNulo(dados.contatoEmail)?.toLowerCase() ?? null
  const contatoWhatsapp = textoOuNulo(dados.contatoWhatsapp)
  const contatoLink = textoOuNulo(dados.contatoLink)

  // RN03: título, descrição e tipo obrigatórios, com tamanho mínimo e máximo
  if (titulo.length < 5 || titulo.length > 100) {
    throw new ValidacaoError('O título deve ter entre 5 e 100 caracteres')
  }
  if (descricao.length < 20 || descricao.length > 2000) {
    throw new ValidacaoError('A descrição deve ter entre 20 e 2000 caracteres')
  }

  // RN04: tipo deve ser um dos tipos permitidos
  if (!ehTipoValido(tipo)) {
    throw new ValidacaoError(`Tipo inválido. Use: ${TIPOS_OPORTUNIDADE.join(', ')}`)
  }

  // RN11: toda oportunidade tem uma área, que deve ser uma das áreas permitidas
  if (!ehAreaValida(area)) {
    throw new ValidacaoError(`Área inválida. Use: ${AREAS.join(', ')}`)
  }

  // Campos opcionais
  if (local !== null && local.length > 100) {
    throw new ValidacaoError('O local deve ter no máximo 100 caracteres')
  }
  if (modalidade !== null && !ehModalidadeValida(modalidade)) {
    throw new ValidacaoError(`Modalidade inválida. Use: ${MODALIDADES.join(', ')}`)
  }

  // RN05: ao menos um contato, e cada contato informado em formato válido
  if (!contatoEmail && !contatoWhatsapp && !contatoLink) {
    throw new ValidacaoError('Informe ao menos uma forma de contato: e-mail, WhatsApp ou link')
  }
  if (contatoEmail && !FORMATO_EMAIL.test(contatoEmail)) {
    throw new ValidacaoError('E-mail de contato inválido')
  }

  const whatsappNormalizado = contatoWhatsapp ? apenasDigitos(contatoWhatsapp) : null
  if (whatsappNormalizado !== null && !ehTelefoneBrasileiro(whatsappNormalizado)) {
    throw new ValidacaoError('WhatsApp inválido. Informe DDD + número, por exemplo (86) 90000-0000')
  }

  if (contatoLink && !ehLinkHttps(contatoLink)) {
    throw new ValidacaoError('O link de contato deve ser um endereço https:// válido')
  }

  return {
    titulo,
    descricao,
    tipo,
    area,
    local,
    modalidade,
    contatoEmail,
    contatoWhatsapp: whatsappNormalizado,
    contatoLink,
  }
}

function ehTipoValido(tipo: string): tipo is TipoOportunidade {
  return (TIPOS_OPORTUNIDADE as readonly string[]).includes(tipo)
}

function ehAreaValida(area: string): area is Area {
  return (AREAS as readonly string[]).includes(area)
}

function ehModalidadeValida(modalidade: string): modalidade is Modalidade {
  return (MODALIDADES as readonly string[]).includes(modalidade)
}

// Texto sem espaços nas pontas; qualquer outra coisa vira texto vazio
function textoOuVazio(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : ''
}

// Campo opcional: texto vazio ou ausente vira null
function textoOuNulo(valor: unknown): string | null {
  const texto = textoOuVazio(valor)
  return texto === '' ? null : texto
}

function apenasDigitos(texto: string): string {
  return texto.replace(/\D/g, '')
}

// DDD (2 dígitos) + número de 8 ou 9 dígitos
function ehTelefoneBrasileiro(digitos: string): boolean {
  return digitos.length === 10 || digitos.length === 11
}

function ehLinkHttps(texto: string): boolean {
  try {
    return new URL(texto).protocol === 'https:'
  } catch {
    return false
  }
}