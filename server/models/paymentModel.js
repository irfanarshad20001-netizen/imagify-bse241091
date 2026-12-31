import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 1
    },
    credits: {
        type: Number,
        required: true,
        min: 1
    },
    reference: {
        type: String,
        trim: true
    },
    proofImage: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    approvedAt: Date,
    rejectedAt: Date
}, {
    timestamps: true
})

const paymentModel = mongoose.models.payment ||
    mongoose.model('payment', paymentSchema)

export default paymentModel
