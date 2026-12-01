import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../contexto/AuthContexto'

// Só deixa passar quem está logado; os outros vão para "Entrar" e voltam depois
export function RotaProtegida() {
  const { usuario, carregando } = useAuth()
  const local = useLocation()

  if (carregando) {
    return <p className="container aviso-carregando">Carregando…</p>
  }

  if (!usuario) {
    return <Navigate to="/entrar" replace state={{ depois: local.pathname }} />
  }

  return <Outlet />
}
