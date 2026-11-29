import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { NaoAutenticadoError } from '../errors/erros.js'

// RN01: somente usuário autenticado acessa as rotas protegidas
export function criarMiddlewareAutenticacao(segredoJwt: string) {
  return function autenticar(req: Request, res: Response, next: NextFunction) {
    const cabecalho = req.headers.authorization

    if (!cabecalho || !cabecalho.startsWith('Bearer ')) {
      throw new NaoAutenticadoError('Faça login para continuar')
    }

    const token = cabecalho.slice('Bearer '.length)

    try {
      const conteudo = jwt.verify(token, segredoJwt)

      if (typeof conteudo === 'string' || !conteudo.sub) {
        throw new Error('Token sem usuário')
      }

      res.locals.usuarioId = conteudo.sub
    } catch {
      throw new NaoAutenticadoError('Sessão inválida ou expirada. Faça login novamente')
    }

    next()
  }
}