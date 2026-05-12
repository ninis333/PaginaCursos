import express from 'express'
import cors from 'cors'
import mysql from 'mysql2'

const app = express()
app.use(cors())
app.use(express.json())

const db = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'senai',
  database: 'paginacursos'
})

app.get('/api/cursos', (req, res) => {
  db.query('SELECT * FROM cursos', (err, results) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(results)
  })
})

app.post('/api/cursos', (req, res) => {
  const { nome, periodo } = req.body
  db.query(
    'INSERT INTO cursos (nome, periodo) VALUES (?, ?)',
    [nome, periodo],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message })
      res.status(201).json({ id: result.insertId, nome, periodo })
    }
  )
})

app.listen(4000, () => {
  console.log('API rodando em http://localhost:4000')
})