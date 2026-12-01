import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ErroApi, ehCancelamento, mensagemDoErro } from '../api/cliente'
import { buscarOportunidade } from '../api/oportunidades'
import { Icone } from '../componentes/Icone'
import { rotuloDaArea, rotuloDaModalidade, rotuloDoTipo, type Oportunidade } from '../tipos'
import { contatosDa } from '../utils/contatos'
import { tempoRelativo } from '../utils/datas'
import './Detalhe.css'

type Estado =
  | { situacao: 'carregando' }
  | { situacao: 'nao-encontrada' }
  | { situacao: 'erro'; mensagem: string }
  | { situacao: 'pronto'; oportunidade: Oportunidade }

export function Detalhe() {
  const { id = '' } = useParams()
  const [estado, setEstado] = useState<Estado>({ situacao: 'carregando' })

  useEffect(() => {
    const controle = new AbortController()

    buscarOportunidade(id, controle.signal)
      .then((oportunidade) => setEstado({ situacao: 'pronto', oportunidade }))
      .catch((erro: unknown) => {
        if (ehCancelamento(erro)) return
        if (erro instanceof ErroApi && erro.status === 404) {
          setEstado({ situacao: 'nao-encontrada' })
        } else {
          setEstado({ situacao: 'erro', mensagem: mensagemDoErro(erro) })
        }
      })

    return () => controle.abort()
  }, [id])

  return (
    <div className="container detalhe">
      <Link to="/" className="voltar">
        <Icone nome="voltar" tamanho={16} />
        Voltar para as oportunidades
      </Link>

      {estado.situacao === 'carregando' && <p className="aviso-carregando">Carregando…</p>}

      {estado.situacao === 'nao-encontrada' && (
        <div className="estado-vazio">
          <h2>Oportunidade não encontrada</h2>
          <p>Ela pode ter sido encerrada por quem publicou ou o endereço está incorreto.</p>
          <Link to="/" className="botao botao--contorno">
            Ver oportunidades abertas
          </Link>
        </div>
      )}

      {estado.situacao === 'erro' && (
        <div className="estado-vazio">
          <h2>Não foi possível carregar a oportunidade</h2>
          <p>{estado.mensagem}</p>
        </div>
      )}

      {estado.situacao === 'pronto' && <ConteudoDetalhe oportunidade={estado.oportunidade} />}
    </div>
  )
}

function ConteudoDetalhe({ oportunidade }: { oportunidade: Oportunidade }) {
  const { tipo, area, titulo, descricao, local, modalidade, criadoEm } = oportunidade
  const contatos = contatosDa(oportunidade)

  return (
    <div className="detalhe__grade">
      <article className="caixa detalhe__principal">
        <div className="detalhe__tipo">
          <div className="detalhe__categoria">
            <span className="selo-categoria">{rotuloDoTipo(tipo)}</span>
            <span className="selo-area">{rotuloDaArea(area)}</span>
          </div>
          <time className="detalhe__data" dateTime={criadoEm}>
            Publicada {tempoRelativo(criadoEm)}
          </time>
        </div>

        <h1>{titulo}</h1>

        {(local || modalidade) && (
          <ul className="detalhe__info">
            {local && (
              <li>
                <Icone nome="local" />
                {local}
              </li>
            )}
            {modalidade && (
              <li>
                <Icone nome="modalidade" />
                {rotuloDaModalidade(modalidade)}
              </li>
            )}
          </ul>
        )}

        <h2>Sobre a oportunidade</h2>
        <p className="detalhe__descricao">{descricao}</p>
      </article>

      <aside className="caixa detalhe__contato" aria-labelledby="titulo-contato">
        <h2 id="titulo-contato">Formas de contato</h2>

        <div className="detalhe__botoes">
          {contatos.map((contato, indice) => (
            <a
              key={contato.tipo}
              href={contato.endereco}
              className={`botao botao--largo ${indice === 0 ? 'botao--primario' : 'botao--contorno'}`}
              target={contato.tipo === 'email' ? undefined : '_blank'}
              rel="noreferrer"
            >
              <Icone nome={contato.tipo} />
              {contato.acao}
            </a>
          ))}
        </div>

        <ul className="detalhe__enderecos">
          {contatos.map((contato) => (
            <li key={contato.tipo}>
              <span>{contato.rotulo}:</span> {contato.valor}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
