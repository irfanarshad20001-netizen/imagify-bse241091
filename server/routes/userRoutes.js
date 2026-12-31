import express from 'express'
import {
    registerUser,
    loginUser,
    getUserCredits
} from '../controllers/userController.js'
import auth from '../middleware/auth.js'

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/credits', auth, getUserCredits)

export default userRouter
