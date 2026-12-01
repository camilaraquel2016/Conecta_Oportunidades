import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../contexto/AuthContexto'
import './Layout.css'

export function Layout() {
  const { usuario, sair } = useAuth()

  return (
    <div className="layout">
      <header className="cabecalho">
        <div className="container cabecalho__conteudo">
          <Link to="/" className="marca">
            <span className="marca__simbolo" aria-hidden="true">
              C
            </span>
            <span>
              Conecta <span className="so-telas-grandes">Oportunidades</span>
            </span>
          </Link>

          <nav className="cabecalho__acoes" aria-label="Conta">
            {usuario ? (
              <>
                <NavLink to="/minhas" className="cabecalho__link">
                  Minhas <span className="so-telas-grandes">oportunidades</span>
                </NavLink>
                <span className="usuario" title={usuario.email}>
                  <span className="usuario__inicial" aria-hidden="true">
                    {usuario.nome.charAt(0).toUpperCase()}
                  </span>
                  <span className="usuario__nome">{usuario.nome.split(' ')[0]}</span>
                </span>
                <button type="button" className="cabecalho__link" onClick={sair}>
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link to="/entrar" className="cabecalho__link">
                  Entrar
                </Link>
                <Link to="/entrar" state={{ depois: '/publicar' }} className="botao botao--claro">
                  <span>
                    Publicar<span className="so-telas-grandes"> oportunidade</span>
                  </span>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="conteudo">
        <Outlet />
      </main>

      <footer className="rodape">
        <div className="container">
          Conecta Oportunidades é um projeto acadêmico. Os dados exibidos são fictícios.
        </div>
      </footer>
    </div>
  )
}
