import { requisitar } from './cliente'
import type { Area, DadosOportunidade, Oportunidade, TipoOportunidade } from '../tipos'

interface FiltroVitrine {
  tipo: TipoOportunidade | null
  area: Area | null
  busca: string
}

export function listarOportunidades(filtro: FiltroVitrine, sinal?: AbortSignal) {
  const parametros = new URLSearchParams()

  if (filtro.tipo) parametros.set('tipo', filtro.tipo)
  if (filtro.area) parametros.set('area', filtro.area)
  if (filtro.busca.trim()) parametros.set('busca', filtro.busca.trim())

  const consulta = parametros.toString()
  return requisitar<Oportunidade[]>(`/oportunidades${consulta ? `?${consulta}` : ''}`, { sinal })
}

export function buscarOportunidade(id: string, sinal?: AbortSignal) {
  return requisitar<Oportunidade>(`/oportunidades/${encodeURIComponent(id)}`, { sinal })
}

export function listarMinhas(token: string, sinal?: AbortSignal) {
  return requisitar<Oportunidade[]>('/oportunidades/minhas', { token, sinal })
}

export function criarOportunidade(token: string, dados: DadosOportunidade) {
  return requisitar<Oportunidade>('/oportunidades', { metodo: 'POST', corpo: dados, token })
}

export function editarOportunidade(token: string, id: string, dados: DadosOportunidade) {
  return requisitar<Oportunidade>(`/oportunidades/${encodeURIComponent(id)}`, {
    metodo: 'PUT',
    corpo: dados,
    token,
  })
}

export function encerrarOportunidade(token: string, id: string) {
  return requisitar<Oportunidade>(`/oportunidades/${encodeURIComponent(id)}/encerrar`, {
    metodo: 'PATCH',
    token,
  })
}
