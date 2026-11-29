import {
  MODALIDADES,
  TIPOS_OPORTUNIDADE,
  type Modalidade,
  type Oportunidade,
  type TipoOportunidade,
} from '../domain/oportunidade.js'
import type { OportunidadeRepository } from '../repositories/oportunidade-repository.js'
import { ValidacaoError } from '../errors/erros.js'

export interface FiltroVitrine {
  tipo?: string
  busca?: string
}

export interface DadosOportunidade {
  titulo?: unknown
  descricao?: unknown
  tipo?: unknown
  local?: unknown
  modalidade?: unknown
  contatoEmail?: unknown
  contatoWhatsapp?: unknown
  contatoLink?: unknown
}

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export class OportunidadeService {
  constructor(private readonly repositorio: OportunidadeRepository) {}

  // RN06: a vitrine pública mostra apenas oportunidades abertas
  // RN10: filtro por tipo, busca no título, mais recentes primeiro
  async listarVitrine(filtro: FiltroVitrine): Promise<Oportunidade[]> {
    if (filtro.tipo !== undefined && !ehTipoValido(filtro.tipo)) {
      // RN04: tipo deve ser um dos tipos permitidos
      throw new ValidacaoError(`Tipo inválido. Use: ${TIPOS_OPORTUNIDADE.join(', ')}`)
    }

    const busca = filtro.busca?.trim()

    return this.repositorio.listar({
      status: 'ABERTA',
      tipo: filtro.tipo,
      busca: busca ? busca : undefined,
    })
  }

  async criar(publicadorId: string, dados: DadosOportunidade): Promise<Oportunidade> {
    const titulo = textoOuVazio(dados.titulo)
    const descricao = textoOuVazio(dados.descricao)
    const tipo = textoOuVazio(dados.tipo)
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

    return this.repositorio.criar({
      publicadorId,
      titulo,
      descricao,
      tipo,
      local,
      modalidade,
      contatoEmail,
      contatoWhatsapp: whatsappNormalizado,
      contatoLink,
      status: 'ABERTA',
    })
  }
}

function ehTipoValido(tipo: string): tipo is TipoOportunidade {
  return (TIPOS_OPORTUNIDADE as readonly string[]).includes(tipo)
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