import type { Request, Response } from 'express'
import type { UsuarioService } from '../services/usuario-service.js'

export class UsuarioController {
  constructor(private readonly service: UsuarioService) {}

  cadastrar = async (req: Request, res: Response) => {
    const usuario = await this.service.cadastrar(req.body ?? {})
    res.status(201).json(usuario)
  }
}