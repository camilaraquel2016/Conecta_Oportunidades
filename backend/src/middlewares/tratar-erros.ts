import type { NextFunction, Request, Response } from 'express'
import {
  ConflitoError,
  NaoAutenticadoError,
  NaoEncontradoError,
  ProibidoError,
  ValidacaoError,
} from '../errors/erros.js'

export function tratarErros(erro: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (erro instanceof ValidacaoError) {
    res.status(400).json({ erro: erro.message })
    return
  }

  if (erro instanceof NaoAutenticadoError) {
    res.status(401).json({ erro: erro.message })
    return
  }

  if (erro instanceof ProibidoError) {
    res.status(403).json({ erro: erro.message })
    return
  }

  if (erro instanceof NaoEncontradoError) {
    res.status(404).json({ erro: erro.message })
    return
  }
  
  if (erro instanceof ConflitoError) {
    res.status(409).json({ erro: erro.message })
    return
  }

  console.error(erro)
  res.status(500).json({ erro: 'Erro interno do servidor' })
}