import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { mensagemDoErro } from '../api/cliente'
import { useAuth } from '../contexto/AuthContexto'
import './Entrar.css'

type Modo = 'entrar' | 'cadastrar'

export function Entrar() {
  const { usuario, entrar, cadastrar } = useAuth()
  const navegar = useNavigate()
  const local = useLocation()

  // Para onde ir depois do login (ex.: veio do botão "Publicar oportunidade")
  const depois = (local.state as { depois?: string } | null)?.depois ?? '/minhas'

  const [modo, setModo] = useState<Modo>('entrar')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  if (usuario) {
    return <Navigate to={depois} replace />
  }

  function trocarModo(novo: Modo) {
    setModo(novo)
    setErro(null)
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErro(null)
    setEnviando(true)

    try {
      if (modo === 'entrar') {
        await entrar(email, senha)
      } else {
        await cadastrar(nome, email, senha)
      }
      navegar(depois, { replace: true })
    } catch (falha) {
      setErro(mensagemDoErro(falha))
    } finally {
      setEnviando(false)
    }
  }

  const cadastrando = modo === 'cadastrar'

  return (
    <div className="container entrar">
      <div className="caixa entrar__caixa">
        <div className="abas" role="tablist" aria-label="Entrar ou criar conta">
          <button
            type="button"
            role="tab"
            aria-selected={!cadastrando}
            className="abas__item"
            onClick={() => trocarModo('entrar')}
          >
            Entrar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={cadastrando}
            className="abas__item"
            onClick={() => trocarModo('cadastrar')}
          >
            Criar conta
          </button>
        </div>

        <h1>{cadastrando ? 'Crie sua conta para publicar' : 'Entre para publicar'}</h1>
        <p className="entrar__texto">Só quem publica oportunidades precisa de conta.</p>

        <form className="entrar__formulario" onSubmit={enviar}>
          {cadastrando && (
            <div className="campo">
              <label htmlFor="nome" className="campo__rotulo">
                Nome
              </label>
              <input
                id="nome"
                className="campo__entrada"
                autoComplete="name"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
          )}

          <div className="campo">
            <label htmlFor="email" className="campo__rotulo">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              className="campo__entrada"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="senha" className="campo__rotulo">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              className="campo__entrada"
              autoComplete={cadastrando ? 'new-password' : 'current-password'}
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            {cadastrando && <span className="campo__dica">Mínimo de 8 caracteres.</span>}
          </div>

          {erro && (
            <p className="alerta-erro" role="alert">
              {erro}
            </p>
          )}

          <button type="submit" className="botao botao--primario botao--largo" disabled={enviando}>
            {enviando ? 'Aguarde…' : cadastrando ? 'Criar conta' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}
