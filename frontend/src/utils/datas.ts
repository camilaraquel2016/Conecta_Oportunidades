const formatadorRelativo = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })
const formatadorData = new Intl.DateTimeFormat('pt-BR')

const UNIDADES: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 60 * 60 * 24 * 365],
  ['month', 60 * 60 * 24 * 30],
  ['week', 60 * 60 * 24 * 7],
  ['day', 60 * 60 * 24],
  ['hour', 60 * 60],
  ['minute', 60],
]

// "há 2 dias", "ontem", "há 3 horas"...
export function tempoRelativo(dataIso: string): string {
  const segundos = (new Date(dataIso).getTime() - Date.now()) / 1000

  for (const [unidade, tamanho] of UNIDADES) {
    if (Math.abs(segundos) >= tamanho) {
      return formatadorRelativo.format(Math.round(segundos / tamanho), unidade)
    }
  }

  return 'agora mesmo'
}

// "27/11/2026"
export function dataCurta(dataIso: string): string {
  return formatadorData.format(new Date(dataIso))
}
