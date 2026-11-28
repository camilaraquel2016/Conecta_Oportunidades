import express from 'express'
import { pool } from './database/conexao.js'
import { PostgresOportunidadeRepository } from './repositories/postgres-oportunidade-repository.js'
import { OportunidadeService } from './services/oportunidade-service.js'
import { OportunidadeController } from './controllers/oportunidade-controller.js'
import { criarRotasOportunidades } from './routes/oportunidade-routes.js'
import { tratarErros } from './middlewares/tratar-erros.js'

export const app = express()

app.use(express.json())

// Montagem das camadas (injeção de dependência)
const oportunidadeRepository = new PostgresOportunidadeRepository(pool)
const oportunidadeService = new OportunidadeService(oportunidadeRepository)
const oportunidadeController = new OportunidadeController(oportunidadeService)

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