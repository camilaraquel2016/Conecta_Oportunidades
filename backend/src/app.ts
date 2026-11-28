import express from 'express'
import { pool } from './database/conexao.js'

export const app = express()

app.use(express.json())

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok', banco: 'conectado' })
  } catch (erro){
    console.error(erro)
    res.status(503).json({ status: 'erro', banco: 'indisponível' })
  }
})