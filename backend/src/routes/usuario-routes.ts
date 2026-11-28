import { Router } from 'express'
import type { UsuarioController } from '../controllers/usuario-controller.js'

export function criarRotasUsuarios(controller: UsuarioController) {
  const router = Router()

  router.post('/', controller.cadastrar)

  return router
}