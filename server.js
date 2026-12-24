import express from 'express'

const app = express()
const PORT = 3000

app.use(express.static('public'))

app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toString() })
})

app.get('/api/about', (req, res) => {
  res.json({ name: 'Doris', city: 'Taichung' })
})

app.listen(PORT, (err) => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})

