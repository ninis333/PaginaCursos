import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const cursos = []

app.get('/api/cursos', (req, res) => {
  res.json(cursos)
})

app.post('/api/cursos', (req, res) => {
  const curso = req.body
  cursos.push(curso)
  res.status(201).json(curso)
})

app.listen(4000, () => {
  console.log('API rodando em http://localhost:4000')
})