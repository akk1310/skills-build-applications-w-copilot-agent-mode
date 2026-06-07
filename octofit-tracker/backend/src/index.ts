import express from 'express'
import mongoose from 'mongoose'

const app = express()
app.use(express.json())

const PORT = Number(process.env.PORT) || 8000
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/octofit'

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

async function start() {
  try {
    await mongoose.connect(MONGO_URL)
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`))
  } catch (err) {
    console.error('Failed to start server', err)
    process.exit(1)
  }
}

start()
