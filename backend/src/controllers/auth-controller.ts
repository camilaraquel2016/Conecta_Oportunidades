import type { Request, Response } from 'express'
import type { AuthService } from '../services/auth-service.js'

export class AuthController {
  constructor(private readonly service: AuthService) {}

  login = async (req: Request, res: Response) => {
    const resultado = await this.service.login(req.body ?? {})
    res.status(200).json(resultado)
  }

  me = async (_req: Request, res: Response) => {
    const usuario = await this.service.usuarioAtual(res.locals.usuarioId)
    res.status(200).json(usuario)
  }
}