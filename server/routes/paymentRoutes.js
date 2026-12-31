import express from 'express'
import {
    approvePayment,
    createPaymentProof,
    getPendingPayments,
    rejectPayment
} from '../controllers/paymentController.js'
import auth from '../middleware/auth.js'

const paymentRouter = express.Router()

paymentRouter.post('/proof', auth, createPaymentProof)
paymentRouter.get('/pending', getPendingPayments)
paymentRouter.post('/approve/:id', approvePayment)
paymentRouter.post('/reject/:id', rejectPayment)

export default paymentRouter
