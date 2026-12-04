import type { Request, Response } from 'express'
import type { OportunidadeService } from '../services/oportunidade-service.js'

export class OportunidadeController {
  constructor(private readonly service: OportunidadeService) {}

  listar = async (req: Request, res: Response) => {
    const { tipo, area, modalidade, busca } = req.query

    const oportunidades = await this.service.listarVitrine({
      tipo: typeof tipo === 'string' ? tipo : undefined,
      area: typeof area === 'string' ? area : undefined,
      modalidade: typeof modalidade === 'string' ? modalidade : undefined,
      busca: typeof busca === 'string' ? busca : undefined,
    })

    res.status(200).json(oportunidades)
  }

  detalhar = async (req: Request, res: Response) => {
    const oportunidade = await this.service.buscarPublica(String(req.params.id))
    res.status(200).json(oportunidade)
  }

  listarMinhas = async (_req: Request, res: Response) => {
    const oportunidades = await this.service.listarDoPublicador(res.locals.usuarioId)
    res.status(200).json(oportunidades)
  }

  criar = async (req: Request, res: Response) => {
    const oportunidade = await this.service.criar(res.locals.usuarioId, req.body ?? {})
    res.status(201).json(oportunidade)
  }

  editar = async (req: Request, res: Response) => {
    const oportunidade = await this.service.editar(
      String(req.params.id),
      res.locals.usuarioId,
      req.body ?? {},
    )
    res.status(200).json(oportunidade)
  }

  encerrar = async (req: Request, res: Response) => {
    const oportunidade = await this.service.encerrar(String(req.params.id), res.locals.usuarioId)
    res.status(200).json(oportunidade)
  }
}