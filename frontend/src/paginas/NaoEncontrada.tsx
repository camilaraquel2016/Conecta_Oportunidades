import { Link } from 'react-router-dom'

export function NaoEncontrada() {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div className="estado-vazio">
        <h2>Página não encontrada</h2>
        <p>O endereço que você abriu não existe.</p>
        <Link to="/" className="botao botao--primario">
          Ver oportunidades
        </Link>
      </div>
    </div>
  )
}
