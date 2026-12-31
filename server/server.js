import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'
import paymentRouter from './routes/paymentRoutes.js'

const PORT = process.env.PORT || 4000
const app = express()

app.use(express.json({ limit: '10mb' }))
app.use(cors())

await connectDB()

app.get('/', (req, res) => res.send('API Working'))
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)
app.use('/api/payment', paymentRouter)

app.listen(PORT, () => console.log('Server running on port ' + PORT))