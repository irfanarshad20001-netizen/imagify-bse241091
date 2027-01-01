import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import {
    mkdirSync,
    readFileSync,
    unlinkSync,
    writeFileSync
} from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'
import paymentRouter from './routes/paymentRoutes.js'

const PORT = process.env.PORT || 4000
const app = express()
const runtimeDir = join(dirname(fileURLToPath(import.meta.url)), '.runtime')
const pidFile = join(runtimeDir, 'backend.pid')

const removePidFile = () => {
    try {
        if (readFileSync(pidFile, 'utf8').trim() === String(process.pid)) {
            unlinkSync(pidFile)
        }
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('Unable to remove backend PID file:', error)
        }
    }
}

const validateProviderConfig = () => {
    if (process.env.IMAGE_PROVIDER === 'cloudflare') {
        const url = process.env.CLOUDFLARE_WORKER_URL
        const key = process.env.CLOUDFLARE_WORKER_API_KEY

        if (!url || !key || !/^https?:\/\//i.test(url)) {
            throw new Error('Cloudflare Worker URL/API_KEY configuration is invalid')
        }
    }
}

app.use(express.json({ limit: '10mb' }))
app.use(cors())

await connectDB()
validateProviderConfig()

app.get('/', (req, res) => res.send('API Working'))
app.get('/api/health', (req, res) => res.json({
    success: true,
    message: 'API is running',
    provider: process.env.IMAGE_PROVIDER || 'pollinations',
    configReady: process.env.IMAGE_PROVIDER === 'cloudflare'
        ? Boolean(
            process.env.CLOUDFLARE_WORKER_URL &&
            process.env.CLOUDFLARE_WORKER_API_KEY
        )
        : true,
    startupAt: process.env.STARTUP_AT || null,
    pid: process.pid
}))
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)
app.use('/api/payment', paymentRouter)

let server = null

if (!process.env.VERCEL) {
    server = app.listen(PORT, () => {
        mkdirSync(runtimeDir, { recursive: true })
        writeFileSync(pidFile, String(process.pid))
        process.env.STARTUP_AT = new Date().toISOString()
        console.log('Server running on port ' + PORT)
    })

    server.on('error', (error) => {
        console.error('Server startup error:', error)
        process.exit(1)
    })

    const shutdown = () => {
        server.close(() => {
            removePidFile()
            process.exit(0)
        })
    }

    process.once('SIGTERM', shutdown)
    process.once('SIGINT', shutdown)
}

export default app