import express from 'express'
import { pool } from './database/conexao.js'
import { PostgresOportunidadeRepository } from './repositories/postgres-oportunidade-repository.js'
import { OportunidadeService } from './services/oportunidade-service.js'
import { OportunidadeController } from './controllers/oportunidade-controller.js'
import { criarRotasOportunidades } from './routes/oportunidade-routes.js'

import { PostgresUsuarioRepository } from './repositories/postgres-usuario-repository.js'
import { UsuarioService } from './services/usuario-service.js'
import { UsuarioController } from './controllers/usuario-controller.js'
import { criarRotasUsuarios } from './routes/usuario-routes.js'

import { tratarErros } from './middlewares/tratar-erros.js'

export const app = express()

app.use(express.json())

// Montagem das camadas (injeção de dependência)
const oportunidadeRepository = new PostgresOportunidadeRepository(pool)
const oportunidadeService = new OportunidadeService(oportunidadeRepository)
const oportunidadeController = new OportunidadeController(oportunidadeService)

const usuarioRepository = new PostgresUsuarioRepository(pool)
const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)

app.use('/usuarios', criarRotasUsuarios(usuarioController))

app.use('/oportunidades', criarRotasOportunidades(oportunidadeController))

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok', banco: 'conectado' })
  } catch (erro) {
    console.error('Erro ao conectar no banco:', erro)
    res.status(503).json({ status: 'erro', banco: 'indisponível' })
  }
})

app.use(tratarErros)