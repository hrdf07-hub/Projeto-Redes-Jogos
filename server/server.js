import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
const PORT = 3001

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ficheiroJogos = path.join(__dirname, 'jogos.json')

app.use(cors())
app.use(express.json())

// O servidor lê os cinco jogos do ficheiro quando arranca.
let jogos = JSON.parse(fs.readFileSync(ficheiroJogos, 'utf8'))

// Guarda a nova lista no ficheiro e atualiza os dados em memória.
function save(novaLista) {
  fs.writeFileSync(ficheiroJogos, JSON.stringify(novaLista, null, 2), 'utf8')
  jogos = novaLista
}

app.get('/api/jogos', (req, res) => {
  try {
    return res.status(200).json(jogos)
  } catch {
    return res.status(500).json({ error: 'Erro ao carregar os jogos.' })
  }
})

app.post('/api/jogos', (req, res) => {
  const { name, platform, hours } = req.body
  const horas = Number(hours)

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof platform !== 'string' ||
    !['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'].includes(platform) ||
    hours === '' ||
    hours === null ||
    hours === undefined ||
    !Number.isFinite(horas) ||
    horas < 0
  ) {
    return res.status(400).json({
      error: 'Indica um nome, uma plataforma válida e um número de horas igual ou superior a zero.'
    })
  }

  try {
    const novoId = jogos.length
      ? Math.max(...jogos.map(jogo => Number(jogo.id) || 0)) + 1
      : 1

    const novoJogo = {
      id: novoId,
      name: name.trim(),
      platform,
      hours: horas
    }

    save([...jogos, novoJogo])
    return res.status(201).json(novoJogo)
  } catch {
    return res.status(500).json({ error: 'Não foi possível guardar o jogo.' })
  }
})

app.delete('/api/jogos/:id', (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id < 1) {
    return res.status(404).json({ error: 'Jogo não encontrado.' })
  }

  const existe = jogos.some(jogo => Number(jogo.id) === id)
  if (!existe) {
    return res.status(404).json({ error: 'Jogo não encontrado.' })
  }

  try {
    save(jogos.filter(jogo => Number(jogo.id) !== id))
    return res.status(204).send()
  } catch {
    return res.status(500).json({ error: 'Não foi possível apagar o jogo.' })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor iniciado em http://localhost:${PORT}`)
})
