import { Link } from 'react-router-dom'
import { Icone } from './Icone'
import { rotuloDaArea, rotuloDaModalidade, type Oportunidade } from '../tipos'
import { contatosDa } from '../utils/contatos'
import { tempoRelativo } from '../utils/datas'
import './CartaoOportunidade.css'

interface Props {
  oportunidade: Oportunidade
}

export function CartaoOportunidade({ oportunidade }: Props) {
  const { id, area, titulo, descricao, local, modalidade, criadoEm } = oportunidade
  const contatos = contatosDa(oportunidade)

  return (
    <article className="cartao caixa">
      {/* O tipo não aparece no card: na vitrine, os cards já ficam separados por tipo */}
      <div className="cartao__topo">
        <span className="cartao__area">{rotuloDaArea(area)}</span>
        <time className="cartao__data" dateTime={criadoEm}>
          {tempoRelativo(criadoEm)}
        </time>
      </div>

      <h3 className="cartao__titulo">
        <Link to={`/oportunidades/${id}`}>{titulo}</Link>
      </h3>

      {(local || modalidade) && (
        <ul className="cartao__detalhes">
          {local && (
            <li>
              <Icone nome="local" tamanho={16} />
              {local}
            </li>
          )}
          {modalidade && (
            <li>
              <Icone nome="modalidade" tamanho={16} />
              {rotuloDaModalidade(modalidade)}
            </li>
          )}
        </ul>
      )}

      <p className="cartao__descricao">{descricao}</p>

      <div className="cartao__rodape">
        <p className="cartao__rotulo">Contato por</p>
        <div className="cartao__contatos">
          {contatos.map((contato) => (
            <a
              key={contato.tipo}
              href={contato.endereco}
              className="contato-rapido"
              target={contato.tipo === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={`${contato.acao}: ${titulo}`}
            >
              <Icone nome={contato.tipo} tamanho={17} />
              {contato.rotulo}
            </a>
          ))}
        </div>

        <Link to={`/oportunidades/${id}`} className="botao botao--contorno botao--pequeno botao--largo">
          Ver oportunidade
        </Link>
      </div>
    </article>
  )
}
