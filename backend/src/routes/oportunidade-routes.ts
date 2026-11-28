import { Router } from 'express'
import type { OportunidadeController } from '../controllers/oportunidade-controller.js'

export function criarRotasOportunidades(controller: OportunidadeController) {
  const router = Router()

  router.get('/', controller.listar)

  return router
}