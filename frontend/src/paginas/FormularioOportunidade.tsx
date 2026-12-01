import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { mensagemDoErro } from '../api/cliente'
import { buscarOportunidade, criarOportunidade, editarOportunidade } from '../api/oportunidades'
import { Icone, IconeDoTipo } from '../componentes/Icone'
import { useAuth } from '../contexto/AuthContexto'
import { AREAS, MODALIDADES, TIPOS, type DadosOportunidade, type Oportunidade } from '../tipos'
import { formatarTelefone } from '../utils/contatos'
import './FormularioOportunidade.css'

const VAZIO: DadosOportunidade = {
  titulo: '',
  descricao: '',
  tipo: '',
  area: '',
  local: '',
  modalidade: '',
  contatoEmail: '',
  contatoWhatsapp: '',
  contatoLink: '',
}

function dadosDa(oportunidade: Oportunidade): DadosOportunidade {
  return {
    titulo: oportunidade.titulo,
    descricao: oportunidade.descricao,
    tipo: oportunidade.tipo,
    area: oportunidade.area,
    local: oportunidade.local ?? '',
    modalidade: oportunidade.modalidade ?? '',
    contatoEmail: oportunidade.contatoEmail ?? '',
    contatoWhatsapp: oportunidade.contatoWhatsapp ? formatarTelefone(oportunidade.contatoWhatsapp) : '',
    contatoLink: oportunidade.contatoLink ?? '',
  }
}

// A mesma tela serve para criar (/publicar) e editar (/minhas/:id/editar)
export function FormularioOportunidade() {
  const { id } = useParams()
  const editando = id !== undefined
  const { token } = useAuth()
  const navegar = useNavigate()

  const [dados, setDados] = useState<DadosOportunidade>(VAZIO)
  const [carregando, setCarregando] = useState(editando)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  // Na edição, carrega os dados atuais da oportunidade
  useEffect(() => {
    if (!id) return

    buscarOportunidade(id)
      .then((oportunidade) => setDados(dadosDa(oportunidade)))
      .catch((falha) => setErro(mensagemDoErro(falha)))
      .finally(() => setCarregando(false))
  }, [id])

  function alterar<C extends keyof DadosOportunidade>(campo: C, valor: DadosOportunidade[C]) {
    setDados((atual) => ({ ...atual, [campo]: valor }))
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    if (!token) return

    setErro(null)
    setEnviando(true)

    try {
      if (id) {
        await editarOportunidade(token, id, dados)
      } else {
        await criarOportunidade(token, dados)
      }
      navegar('/minhas')
    } catch (falha) {
      // As regras (RN03, RN04, RN05) são conferidas no back-end; mostramos a mensagem dele
      setErro(mensagemDoErro(falha))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="container formulario">
      <Link to="/minhas" className="voltar">
        <Icone nome="voltar" tamanho={16} />
        Voltar para minhas oportunidades
      </Link>

      <h1>{editando ? 'Editar oportunidade' : 'Nova oportunidade'}</h1>

      {carregando ? (
        <p className="aviso-carregando">Carregando…</p>
      ) : (
        <form className="caixa formulario__caixa" onSubmit={enviar} noValidate>
          {erro && (
            <p className="alerta-erro" role="alert">
              {erro}
            </p>
          )}

          <fieldset className="campo">
            <legend className="campo__rotulo">Tipo</legend>
            <div className="opcoes-tipo">
              {TIPOS.map((tipo) => (
                <label key={tipo.valor} className="opcao-tipo">
                  <input
                    type="radio"
                    name="tipo"
                    value={tipo.valor}
                    checked={dados.tipo === tipo.valor}
                    onChange={() => alterar('tipo', tipo.valor)}
                  />
                  <IconeDoTipo tipo={tipo.valor} />
                  {tipo.rotulo}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="campo">
            <label htmlFor="area" className="campo__rotulo">
              Área de atuação
            </label>
            <select
              id="area"
              className="campo__entrada"
              value={dados.area}
              onChange={(e) => alterar('area', e.target.value as DadosOportunidade['area'])}
            >
              <option value="" disabled>
                Escolha uma área
              </option>
              {AREAS.map((area) => (
                <option key={area.valor} value={area.valor}>
                  {area.rotulo}
                </option>
              ))}
            </select>
            <span className="campo__dica">
              Não encontrou a sua? Escolha "Outras áreas".
            </span>
          </div>

          <div className="campo">
            <label htmlFor="titulo" className="campo__rotulo">
              Título
            </label>
            <input
              id="titulo"
              className="campo__entrada"
              maxLength={100}
              value={dados.titulo}
              onChange={(e) => alterar('titulo', e.target.value)}
            />
            <span className="campo__dica">Entre 5 e 100 caracteres.</span>
          </div>

          <div className="campo">
            <label htmlFor="descricao" className="campo__rotulo">
              Descrição
            </label>
            <textarea
              id="descricao"
              className="campo__entrada"
              maxLength={2000}
              value={dados.descricao}
              onChange={(e) => alterar('descricao', e.target.value)}
            />
            <span className="campo__dica">
              Conte o que a pessoa vai fazer, os requisitos e os benefícios. Mínimo de 20 caracteres.
            </span>
          </div>

          <div className="formulario__duas-colunas">
            <div className="campo">
              <label htmlFor="local" className="campo__rotulo">
                Local <span className="campo__opcional">(opcional)</span>
              </label>
              <input
                id="local"
                className="campo__entrada"
                placeholder="Ex.: Teresina - PI"
                maxLength={100}
                value={dados.local}
                onChange={(e) => alterar('local', e.target.value)}
              />
            </div>

            <div className="campo">
              <label htmlFor="modalidade" className="campo__rotulo">
                Modalidade <span className="campo__opcional">(opcional)</span>
              </label>
              <select
                id="modalidade"
                className="campo__entrada"
                value={dados.modalidade}
                onChange={(e) => alterar('modalidade', e.target.value as DadosOportunidade['modalidade'])}
              >
                <option value="">Não informar</option>
                {MODALIDADES.map((m) => (
                  <option key={m.valor} value={m.valor}>
                    {m.rotulo}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset className="formulario__contatos">
            <legend className="formulario__subtitulo">Formas de contato</legend>
            <p className="campo__dica">Preencha pelo menos uma.</p>

            <div className="formulario__tres-colunas">
              <div className="campo">
                <label htmlFor="email" className="campo__rotulo">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  className="campo__entrada"
                  value={dados.contatoEmail}
                  onChange={(e) => alterar('contatoEmail', e.target.value)}
                />
              </div>

              <div className="campo">
                <label htmlFor="whatsapp" className="campo__rotulo">
                  WhatsApp
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  className="campo__entrada"
                  placeholder="(86) 90000-0000"
                  value={dados.contatoWhatsapp}
                  onChange={(e) => alterar('contatoWhatsapp', e.target.value)}
                />
              </div>

              <div className="campo">
                <label htmlFor="link" className="campo__rotulo">
                  Site
                </label>
                <input
                  id="link"
                  type="url"
                  className="campo__entrada"
                  placeholder="https://"
                  value={dados.contatoLink}
                  onChange={(e) => alterar('contatoLink', e.target.value)}
                />
              </div>
            </div>
          </fieldset>

          <div className="formulario__botoes">
            <Link to="/minhas" className="botao botao--contorno">
              Cancelar
            </Link>
            <button type="submit" className="botao botao--primario" disabled={enviando}>
              {enviando ? 'Salvando…' : editando ? 'Salvar alterações' : 'Publicar oportunidade'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
