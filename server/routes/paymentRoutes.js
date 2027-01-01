import express from 'express'
import {
    approvePayment,
    createPaymentProof,
    getPendingPayments,
    rejectPayment
} from '../controllers/paymentController.js'
import auth from '../middleware/auth.js'
import adminAuth from '../middleware/adminAuth.js'

const paymentRouter = express.Router()

paymentRouter.post('/proof', auth, createPaymentProof)
paymentRouter.get('/pending', adminAuth, getPendingPayments)
paymentRouter.post('/approve/:id', adminAuth, approvePayment)
paymentRouter.post('/reject/:id', adminAuth, rejectPayment)

export default paymentRouter
