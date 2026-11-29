import type { Request, Response } from 'express'
import type { OportunidadeService } from '../services/oportunidade-service.js'

export class OportunidadeController {
  constructor(private readonly service: OportunidadeService) {}

  listar = async (req: Request, res: Response) => {
    const { tipo, busca } = req.query

    const oportunidades = await this.service.listarVitrine({
      tipo: typeof tipo === 'string' ? tipo : undefined,
      busca: typeof busca === 'string' ? busca : undefined,
    })

    res.status(200).json(oportunidades)
  }

  criar = async (req: Request, res: Response) => {
    const oportunidade = await this.service.criar(res.locals.usuarioId, req.body ?? {})
    res.status(201).json(oportunidade)
  }
}