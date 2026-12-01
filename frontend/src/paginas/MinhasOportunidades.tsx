import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ehCancelamento, mensagemDoErro } from '../api/cliente'
import { encerrarOportunidade, listarMinhas } from '../api/oportunidades'
import { Icone, IconeDoTipo } from '../componentes/Icone'
import { useAuth } from '../contexto/AuthContexto'
import type { Oportunidade } from '../tipos'
import { dataCurta, tempoRelativo } from '../utils/datas'
import './MinhasOportunidades.css'

type Estado =
  | { situacao: 'carregando' }
  | { situacao: 'erro'; mensagem: string }
  | { situacao: 'pronto'; oportunidades: Oportunidade[] }

export function MinhasOportunidades() {
  const { token } = useAuth()
  const [estado, setEstado] = useState<Estado>({ situacao: 'carregando' })

  useEffect(() => {
    if (!token) return
    const controle = new AbortController()

    listarMinhas(token, controle.signal)
      .then((oportunidades) => setEstado({ situacao: 'pronto', oportunidades }))
      .catch((erro: unknown) => {
        if (ehCancelamento(erro)) return
        setEstado({ situacao: 'erro', mensagem: mensagemDoErro(erro) })
      })

    return () => controle.abort()
  }, [token])

  // Troca a oportunidade encerrada na lista, sem precisar recarregar tudo
  function aoEncerrar(atualizada: Oportunidade) {
    setEstado((atual) =>
      atual.situacao === 'pronto'
        ? {
            situacao: 'pronto',
            oportunidades: atual.oportunidades.map((op) => (op.id === atualizada.id ? atualizada : op)),
          }
        : atual,
    )
  }

  const lista = estado.situacao === 'pronto' ? estado.oportunidades : []
  const abertas = lista.filter((op) => op.status === 'ABERTA').length
  const encerradas = lista.length - abertas

  return (
    <div className="container minhas">
      <div className="minhas__topo">
        <div>
          <h1>Minhas oportunidades</h1>
          {estado.situacao === 'pronto' && lista.length > 0 && (
            <p className="minhas__resumo">
              {abertas === 1 ? '1 aberta' : `${abertas} abertas`}
              {encerradas > 0 && (encerradas === 1 ? ' e 1 encerrada' : ` e ${encerradas} encerradas`)}
            </p>
          )}
        </div>
        <Link to="/publicar" className="botao botao--primario">
          <Icone nome="mais" />
          Nova oportunidade
        </Link>
      </div>

      {estado.situacao === 'carregando' && <p className="aviso-carregando">Carregando…</p>}

      {estado.situacao === 'erro' && (
        <div className="estado-vazio">
          <h2>Não foi possível carregar suas oportunidades</h2>
          <p>{estado.mensagem}</p>
        </div>
      )}

      {estado.situacao === 'pronto' && lista.length === 0 && (
        <div className="estado-vazio">
          <h2>Você ainda não publicou nenhuma oportunidade</h2>
          <p>Publique uma vaga, um estágio, um curso ou uma oficina para aparecer na vitrine.</p>
          <Link to="/publicar" className="botao botao--primario">
            Publicar a primeira oportunidade
          </Link>
        </div>
      )}

      {lista.length > 0 && (
        <ul className="minhas__lista">
          {lista.map((oportunidade) => (
            <li key={oportunidade.id}>
              <LinhaOportunidade oportunidade={oportunidade} aoEncerrar={aoEncerrar} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

interface PropsLinha {
  oportunidade: Oportunidade
  aoEncerrar: (atualizada: Oportunidade) => void
}

function LinhaOportunidade({ oportunidade, aoEncerrar }: PropsLinha) {
  const { token } = useAuth()
  const [confirmando, setConfirmando] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  const aberta = oportunidade.status === 'ABERTA'

  async function encerrar() {
    if (!token) return
    setEnviando(true)
    setErro(null)

    try {
      aoEncerrar(await encerrarOportunidade(token, oportunidade.id))
    } catch (falha) {
      setErro(mensagemDoErro(falha))
    } finally {
      setEnviando(false)
      setConfirmando(false)
    }
  }

  return (
    <article className={`caixa linha${aberta ? '' : ' linha--encerrada'}`}>
      <div className="linha__principal">
        <IconeDoTipo tipo={oportunidade.tipo} apagado={!aberta} />

        <div className="linha__textos">
          <h2>
            {aberta ? (
              <Link to={`/oportunidades/${oportunidade.id}`}>{oportunidade.titulo}</Link>
            ) : (
              oportunidade.titulo
            )}
          </h2>
          <p>
            {aberta
              ? `Publicada ${tempoRelativo(oportunidade.criadoEm)}`
              : `Encerrada em ${dataCurta(oportunidade.encerradoEm ?? oportunidade.criadoEm)}`}
          </p>
        </div>

        <span className={`etiqueta${aberta ? ' etiqueta--aberta' : ''}`}>
          {aberta ? 'Aberta' : 'Encerrada'}
        </span>

        {aberta && !confirmando && (
          <div className="linha__acoes">
            <Link
              to={`/minhas/${oportunidade.id}/editar`}
              className="botao botao--contorno botao--pequeno"
            >
              <Icone nome="editar" tamanho={16} />
              Editar
            </Link>
            <button
              type="button"
              className="botao botao--perigo botao--pequeno"
              onClick={() => setConfirmando(true)}
            >
              <Icone nome="encerrar" tamanho={16} />
              Encerrar
            </button>
          </div>
        )}
      </div>

      {/* RN07: encerrar não tem volta, então pedimos confirmação */}
      {confirmando && (
        <div className="linha__confirmacao" role="alert">
          <p>
            Encerrar esta oportunidade? Ela sai da vitrine e <strong>não pode ser reaberta</strong>.
          </p>
          <div className="linha__acoes">
            <button
              type="button"
              className="botao botao--contorno botao--pequeno"
              onClick={() => setConfirmando(false)}
              disabled={enviando}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="botao botao--perigo-cheio botao--pequeno"
              onClick={encerrar}
              disabled={enviando}
            >
              {enviando ? 'Encerrando…' : 'Sim, encerrar'}
            </button>
          </div>
        </div>
      )}

      {erro && (
        <p className="alerta-erro linha__erro" role="alert">
          {erro}
        </p>
      )}
    </article>
  )
}
