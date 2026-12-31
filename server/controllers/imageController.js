import axios from 'axios'
import FormData from 'form-data'
import userModel from '../models/userModel.js'

const generateImage = async (req, res) => {
    const prompt = req.body.prompt?.trim()

    if (!prompt) {
        return res.status(400).json({
            success: false,
            message: 'A prompt is required'
        })
    }

    const apiKey = process.env.CLIPDROP_API

    if (!apiKey || apiKey === 'optional_for_now') {
        return res.status(503).json({
            success: false,
            message: 'Clipdrop API key is not configured'
        })
    }

    const reservedUser = await userModel.findOneAndUpdate(
        {
            _id: req.userId,
            creditBalance: { $gt: 0 }
        },
        { $inc: { creditBalance: -1 } },
        { new: true }
    )

    if (!reservedUser) {
        return res.status(403).json({
            success: false,
            message: 'No credits remaining'
        })
    }

    try {
        const formData = new FormData()
        formData.append('prompt', prompt)

        const response = await axios.post(
            'https://clipdrop-api.co/text-to-image/v1',
            formData,
            {
                headers: {
                    ...formData.getHeaders(),
                    'x-api-key': apiKey
                },
                responseType: 'arraybuffer'
            }
        )

        const resultImage = `data:image/png;base64,${Buffer.from(response.data).toString('base64')}`

        return res.json({
            success: true,
            resultImage,
            creditBalance: reservedUser.creditBalance
        })
    } catch (error) {
        await userModel.updateOne(
            { _id: req.userId },
            { $inc: { creditBalance: 1 } }
        )
        console.error('generateImage error:', error.response?.data || error)
        return res.status(502).json({
            success: false,
            message: 'Unable to generate image'
        })
    }
}

export {
    generateImage
}
