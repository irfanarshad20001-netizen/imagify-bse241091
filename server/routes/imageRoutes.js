import express from 'express'
import { generateImage } from '../controllers/imageController.js'
import { optionalAuth } from '../middleware/auth.js'

const imageRouter = express.Router()

imageRouter.post('/generate', optionalAuth, generateImage)

export default imageRouter
