import { Router, type RequestHandler } from 'express'
import type { AuthController } from '../controllers/auth-controller.js'

export function criarRotasAuth(controller: AuthController, autenticar: RequestHandler) {
  const router = Router()

  router.post('/login', controller.login)
  router.get('/me', autenticar, controller.me)

  return router
}