import { useEffect, useState } from 'react'
import { ehCancelamento, mensagemDoErro } from '../api/cliente'
import { listarOportunidades } from '../api/oportunidades'
import { CartaoOportunidade } from '../componentes/CartaoOportunidade'
import { Icone } from '../componentes/Icone'
import { AREAS, TIPOS, type Area, type Oportunidade, type TipoOportunidade } from '../tipos'
import './Vitrine.css'

// Na visão "Todas", cada tipo mostra só as mais recentes
const LIMITE_POR_SECAO = 3

type Estado =
  | { situacao: 'carregando' }
  | { situacao: 'erro'; mensagem: string }
  | { situacao: 'pronto'; oportunidades: Oportunidade[] }

export function Vitrine() {
  const [tipo, setTipo] = useState<TipoOportunidade | null>(null)
  const [area, setArea] = useState<Area | null>(null)
  const [textoBusca, setTextoBusca] = useState('')
  const [busca, setBusca] = useState('')
  const [estado, setEstado] = useState<Estado>({ situacao: 'carregando' })

  // Busca enquanto a pessoa digita, esperando ela parar por 300 ms
  // (assim não é feita uma requisição a cada letra)
  useEffect(() => {
    const espera = setTimeout(() => setBusca(textoBusca), 300)
    return () => clearTimeout(espera)
  }, [textoBusca])

  // Busca as oportunidades sempre que o tipo, a área ou a busca mudam
  useEffect(() => {
    const controle = new AbortController()
    setEstado({ situacao: 'carregando' })

    listarOportunidades({ tipo, area, busca }, controle.signal)
      .then((oportunidades) => setEstado({ situacao: 'pronto', oportunidades }))
      .catch((erro: unknown) => {
        if (ehCancelamento(erro)) return
        setEstado({ situacao: 'erro', mensagem: mensagemDoErro(erro) })
      })

    // Se o filtro mudar antes da resposta chegar, cancela a requisição antiga
    return () => controle.abort()
  }, [tipo, area, busca])

  // "Ver todos" de uma seção: seleciona o tipo e volta para o topo
  function verTodos(novoTipo: TipoOportunidade) {
    setTipo(novoTipo)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function limparFiltros() {
    setTipo(null)
    setArea(null)
    setTextoBusca('')
    setBusca('')
  }

  const filtros: { valor: TipoOportunidade | null; rotulo: string }[] = [
    { valor: null, rotulo: 'Todas' },
    ...TIPOS.map((t) => ({ valor: t.valor, rotulo: t.plural })),
  ]

  return (
    <>
      <section className="vitrine-topo">
        <div className="container vitrine-topo__conteudo">
          <h1>Empregos, estágios, cursos e oficinas em um só lugar</h1>

          <form className="busca" role="search" onSubmit={(evento) => evento.preventDefault()}>
            <label htmlFor="busca" className="visualmente-oculto">
              Buscar pelo título
            </label>
            <Icone nome="busca" tamanho={20} />
            <input
              id="busca"
              type="search"
              placeholder="Buscar pelo título"
              value={textoBusca}
              onChange={(evento) => setTextoBusca(evento.target.value)}
            />
          </form>

          {/* Filtros: tipos como abas e a lista de áreas ao lado */}
          <div className="barra-filtros">
            <div className="abas-tipo" role="group" aria-label="Filtrar por tipo">
              {filtros.map((filtro) => (
                <button
                  key={filtro.rotulo}
                  type="button"
                  className="aba-tipo"
                  aria-pressed={tipo === filtro.valor}
                  onClick={() => setTipo(filtro.valor)}
                >
                  {filtro.rotulo}
                </button>
              ))}
            </div>

            <span className="barra-filtros__divisor" aria-hidden="true" />

            <label htmlFor="area" className="visualmente-oculto">
              Filtrar por área
            </label>
            <select
              id="area"
              className="seletor-area"
              value={area ?? ''}
              onChange={(evento) => setArea((evento.target.value as Area) || null)}
            >
              <option value="">Todas as áreas</option>
              {AREAS.map((item) => (
                <option key={item.valor} value={item.valor}>
                  {item.rotulo}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="container resultados" aria-live="polite">
        {estado.situacao === 'carregando' && (
          <p className="aviso-carregando">Carregando oportunidades…</p>
        )}

        {estado.situacao === 'erro' && (
          <div className="estado-vazio">
            <h2>Não foi possível carregar as oportunidades</h2>
            <p>{estado.mensagem}</p>
          </div>
        )}

        {estado.situacao === 'pronto' && estado.oportunidades.length === 0 && (
          <div className="estado-vazio">
            <h2>Nenhuma oportunidade encontrada</h2>
            <p>
              {tipo || area || busca
                ? 'Tente outro termo de busca ou veja todas as oportunidades.'
                : 'Ainda não há oportunidades abertas. Volte em breve.'}
            </p>
            {(tipo || area || busca) && (
              <button type="button" className="botao botao--contorno" onClick={limparFiltros}>
                Ver todas as oportunidades
              </button>
            )}
          </div>
        )}

        {estado.situacao === 'pronto' && estado.oportunidades.length > 0 && (
          <>
            <p className="resultados__contagem">
              {estado.oportunidades.length === 1
                ? '1 oportunidade aberta'
                : `${estado.oportunidades.length} oportunidades abertas`}
            </p>

            {tipo === null ? (
              // "Todas": uma seção por tipo, com as mais recentes de cada
              TIPOS.map((item) => {
                const doTipo = estado.oportunidades.filter((op) => op.tipo === item.valor)
                if (doTipo.length === 0) return null

                return (
                  <section key={item.valor} className="secao" aria-labelledby={`secao-${item.valor}`}>
                    <div className="secao__topo">
                      <h2 id={`secao-${item.valor}`} className="secao__titulo">
                        {item.plural}
                      </h2>
                      {doTipo.length > LIMITE_POR_SECAO && (
                        <button type="button" className="ver-todos" onClick={() => verTodos(item.valor)}>
                          Ver todos ({doTipo.length})
                          <span aria-hidden="true">›</span>
                        </button>
                      )}
                    </div>
                    <ListaDeCartoes oportunidades={doTipo.slice(0, LIMITE_POR_SECAO)} />
                  </section>
                )
              })
            ) : (
              // Um tipo escolhido: o nome do tipo e a lista completa (sem "Ver todos")
              <section className="secao" aria-labelledby="secao-escolhida">
                <div className="secao__topo">
                  <h2 id="secao-escolhida" className="secao__titulo">
                    {TIPOS.find((item) => item.valor === tipo)?.plural}
                  </h2>
                </div>
                <ListaDeCartoes oportunidades={estado.oportunidades} />
              </section>
            )}
          </>
        )}
      </section>
    </>
  )
}

function ListaDeCartoes({ oportunidades }: { oportunidades: Oportunidade[] }) {
  return (
    <ul className="resultados__grade">
      {oportunidades.map((oportunidade) => (
        <li key={oportunidade.id}>
          <CartaoOportunidade oportunidade={oportunidade} />
        </li>
      ))}
    </ul>
  )
}