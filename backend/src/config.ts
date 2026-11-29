function variavelObrigatoria(nome: string): string {
  const valor = process.env[nome]
  if (!valor) {
    throw new Error(`Variável de ambiente ${nome} não definida. Copie o .env.example para .env`)
  }
  return valor
}

export const JWT_SECRET = variavelObrigatoria('JWT_SECRET')
export const JWT_EXPIRACAO = '2h'