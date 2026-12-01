import type { TipoOportunidade } from '../tipos'

const DESENHOS = {
  emprego: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  estagio: (
    <>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </>
  ),
  curso: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
      <path d="M4 19V5M8 7h7" />
    </>
  ),
  oficina: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  whatsapp: <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />,
  site: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  area: (
    <>
      <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  local: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  modalidade: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  data: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  busca: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  voltar: <path d="M15 18l-6-6 6-6" />,
  editar: <path d="M4 20h4L19 9l-4-4L4 16z" />,
  encerrar: <rect x="5" y="5" width="14" height="14" rx="2" />,
  mais: <path d="M12 5v14M5 12h14" />,
  check: <path d="M20 6 9 17l-5-5" />,
}

export type NomeIcone = keyof typeof DESENHOS

interface Props {
  nome: NomeIcone
  tamanho?: number
}

// Ícones de linha desenhados em SVG; a cor vem do texto em volta (currentColor)
export function Icone({ nome, tamanho = 18 }: Props) {
  return (
    <svg
      className="icone"
      viewBox="0 0 24 24"
      width={tamanho}
      height={tamanho}
      aria-hidden="true"
      focusable="false"
    >
      {DESENHOS[nome]}
    </svg>
  )
}

const ICONE_DO_TIPO: Record<TipoOportunidade, NomeIcone> = {
  EMPREGO: 'emprego',
  ESTAGIO: 'estagio',
  CURSO: 'curso',
  OFICINA: 'oficina',
}

export function IconeDoTipo({ tipo, apagado = false }: { tipo: TipoOportunidade; apagado?: boolean }) {
  return (
    <span className={`selo-tipo${apagado ? ' selo-tipo--apagado' : ''}`}>
      <Icone nome={ICONE_DO_TIPO[tipo]} />
    </span>
  )
}
