// Erro devolvido pela API, com o status HTTP e a mensagem do campo "erro"
export class ErroApi extends Error {
  status: number

  constructor(mensagem: string, status: number) {
    super(mensagem)
    this.status = status
  }
}

interface OpcoesRequisicao {
  metodo?: 'GET' | 'POST' | 'PUT' | 'PATCH'
  corpo?: unknown
  token?: string | null
  sinal?: AbortSignal
}

// Todas as chamadas à API passam por aqui
export async function requisitar<T>(caminho: string, opcoes: OpcoesRequisicao = {}): Promise<T> {
  const cabecalhos: Record<string, string> = {}

  if (opcoes.corpo !== undefined) {
    cabecalhos['Content-Type'] = 'application/json'
  }
  if (opcoes.token) {
    cabecalhos.Authorization = `Bearer ${opcoes.token}`
  }

  let resposta: Response
  try {
    resposta = await fetch(`/api${caminho}`, {
      method: opcoes.metodo ?? 'GET',
      headers: cabecalhos,
      body: opcoes.corpo !== undefined ? JSON.stringify(opcoes.corpo) : undefined,
      signal: opcoes.sinal,
    })
  } catch (erro) {
    if (erro instanceof DOMException && erro.name === 'AbortError') {
      throw erro
    }
    throw new ErroApi('Não foi possível conectar ao servidor. Verifique se o back-end está rodando.', 0)
  }

  const texto = await resposta.text()
  const dados = texto ? JSON.parse(texto) : null

  if (!resposta.ok) {
    throw new ErroApi(dados?.erro ?? 'Algo deu errado. Tente novamente.', resposta.status)
  }

  return dados as T
}

export function ehCancelamento(erro: unknown): boolean {
  return erro instanceof DOMException && erro.name === 'AbortError'
}

export function mensagemDoErro(erro: unknown): string {
  return erro instanceof Error ? erro.message : 'Algo deu errado. Tente novamente.'
}
