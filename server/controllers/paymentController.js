import paymentModel from '../models/paymentModel.js'
import userModel from '../models/userModel.js'

const hasAdminSecret = (req, res) => {
    if (!process.env.ADMIN_SECRET) {
        res.status(500).json({
            success: false,
            message: 'ADMIN_SECRET is missing from server/.env'
        })
        return false
    }

    if (req.headers['x-admin-secret'] !== process.env.ADMIN_SECRET) {
        res.status(401).json({
            success: false,
            message: 'Invalid admin secret'
        })
        return false
    }

    return true
}

const createPaymentProof = async (req, res) => {
    try {
        const {
            amount,
            credits,
            reference,
            proofImage
        } = req.body

        if (
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0 ||
            !Number.isInteger(Number(credits)) ||
            Number(credits) <= 0 ||
            !proofImage?.startsWith('data:image/')
        ) {
            return res.status(400).json({
                success: false,
                message: 'Amount, credits and a payment screenshot are required'
            })
        }

        const payment = await paymentModel.create({
            user: req.userId,
            amount: Number(amount),
            credits: Number(credits),
            reference: reference?.trim(),
            proofImage
        })

        return res.status(201).json({
            success: true,
            paymentId: payment._id,
            message: 'Payment proof submitted for review'
        })
    } catch (error) {
        console.error('createPaymentProof error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to submit payment proof'
        })
    }
}

const getPendingPayments = async (req, res) => {
    if (!hasAdminSecret(req, res)) return

    try {
        const payments = await paymentModel.find({ status: 'pending' })
            .populate('user', 'name email')
            .sort({ createdAt: -1 })

        return res.json({
            success: true,
            payments
        })
    } catch (error) {
        console.error('getPendingPayments error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to load pending payments'
        })
    }
}

const approvePayment = async (req, res) => {
    if (!hasAdminSecret(req, res)) return

    try {
        const payment = await paymentModel.findOneAndUpdate(
            { _id: req.params.id, status: 'pending' },
            {
                $set: {
                    status: 'approved',
                    approvedAt: new Date()
                }
            },
            { new: true }
        )

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: 'Pending payment not found'
            })
        }

        const userUpdate = await userModel.updateOne(
            { _id: payment.user },
            { $inc: { creditBalance: payment.credits } }
        )

        if (userUpdate.matchedCount === 0) {
            await paymentModel.updateOne(
                { _id: payment._id },
                {
                    $set: { status: 'pending' },
                    $unset: { approvedAt: '' }
                }
            )
            return res.status(404).json({
                success: false,
                message: 'Payment user not found'
            })
        }

        return res.json({
            success: true,
            message: 'Payment approved and credits added'
        })
    } catch (error) {
        console.error('approvePayment error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to approve payment'
        })
    }
}

const rejectPayment = async (req, res) => {
    if (!hasAdminSecret(req, res)) return

    try {
        const payment = await paymentModel.findOneAndUpdate(
            { _id: req.params.id, status: 'pending' },
            {
                $set: {
                    status: 'rejected',
                    rejectedAt: new Date()
                }
            },
            { new: true }
        )

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: 'Pending payment not found'
            })
        }

        return res.json({
            success: true,
            message: 'Payment rejected'
        })
    } catch (error) {
        console.error('rejectPayment error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to reject payment'
        })
    }
}

export {
    createPaymentProof,
    getPendingPayments,
    approvePayment,
    rejectPayment
}
