import { Router, type RequestHandler } from 'express'
import type { OportunidadeController } from '../controllers/oportunidade-controller.js'

export function criarRotasOportunidades(
  controller: OportunidadeController,
  autenticar: RequestHandler,
) {
  const router = Router()

  // Rotas públicas
  router.get('/', controller.listar)

  // Rotas protegidas (RN01)
  router.post('/', autenticar, controller.criar)

  return router
}