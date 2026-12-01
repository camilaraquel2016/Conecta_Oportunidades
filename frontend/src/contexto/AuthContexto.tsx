import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { buscarUsuarioAtual, cadastrarUsuario, fazerLogin } from '../api/auth'
import type { Usuario } from '../tipos'

const CHAVE_TOKEN = 'conecta.token'

interface AuthValor {
  usuario: Usuario | null
  token: string | null
  carregando: boolean
  entrar: (email: string, senha: string) => Promise<void>
  cadastrar: (nome: string, email: string, senha: string) => Promise<void>
  sair: () => void
}

const AuthContexto = createContext<AuthValor | null>(null)

function lerTokenSalvo(): string | null {
  try {
    return localStorage.getItem(CHAVE_TOKEN)
  } catch {
    return null
  }
}

function salvarToken(token: string | null) {
  try {
    if (token) localStorage.setItem(CHAVE_TOKEN, token)
    else localStorage.removeItem(CHAVE_TOKEN)
  } catch {
    // Se o navegador bloquear o armazenamento, a sessão só dura até recarregar a página
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(lerTokenSalvo)
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [carregando, setCarregando] = useState(token !== null)

  // Ao abrir o site com um token salvo, confere se ele ainda vale (GET /auth/me)
  useEffect(() => {
    if (!token || usuario) return

    buscarUsuarioAtual(token)
      .then(setUsuario)
      .catch(() => {
        salvarToken(null)
        setToken(null)
      })
      .finally(() => setCarregando(false))
  }, [token, usuario])

  const entrar = useCallback(async (email: string, senha: string) => {
    const resposta = await fazerLogin(email, senha)
    salvarToken(resposta.token)
    setToken(resposta.token)
    setUsuario(resposta.usuario)
  }, [])

  const cadastrar = useCallback(
    async (nome: string, email: string, senha: string) => {
      await cadastrarUsuario(nome, email, senha)
      await entrar(email, senha)
    },
    [entrar],
  )

  const sair = useCallback(() => {
    salvarToken(null)
    setToken(null)
    setUsuario(null)
  }, [])

  return (
    <AuthContexto.Provider value={{ usuario, token, carregando, entrar, cadastrar, sair }}>
      {children}
    </AuthContexto.Provider>
  )
}

export function useAuth(): AuthValor {
  const valor = useContext(AuthContexto)
  if (!valor) {
    throw new Error('useAuth precisa estar dentro do AuthProvider')
  }
  return valor
}
