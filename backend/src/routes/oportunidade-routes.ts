import { Router, type RequestHandler } from 'express'
import type { OportunidadeController } from '../controllers/oportunidade-controller.js'

export function criarRotasOportunidades(
  controller: OportunidadeController,
  autenticar: RequestHandler,
) {
  const router = Router()

  // Rotas protegidas (RN01)
  router.get('/minhas', autenticar, controller.listarMinhas)
  router.post('/', autenticar, controller.criar)
  router.put('/:id', autenticar, controller.editar)
  router.patch('/:id/encerrar', autenticar, controller.encerrar)

  // Rotas públicas
  router.get('/', controller.listar)
  router.get('/:id', controller.detalhar)

  return router
}