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

    let reservedUser = null

    if (req.userId) {
        reservedUser = await userModel.findOneAndUpdate(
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
    }

    try {
        let response
        let mimeType = 'image/jpeg'

        if (process.env.IMAGE_PROVIDER === 'clipdrop') {
            const apiKey = process.env.CLIPDROP_API

            if (!apiKey || apiKey === 'optional_for_now') {
                throw new Error('Clipdrop API key is not configured')
            }

            const formData = new FormData()
            formData.append('prompt', prompt)
            response = await axios.post(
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
            mimeType = 'image/png'
        } else if (process.env.IMAGE_PROVIDER === 'cloudflare') {
            const workerUrl = process.env.CLOUDFLARE_WORKER_URL
            const workerKey = process.env.CLOUDFLARE_WORKER_API_KEY

            if (!workerUrl || !workerKey) {
                throw new Error('Cloudflare Worker URL or API key missing')
            }

            response = await axios.post(
                workerUrl,
                { prompt },
                {
                    headers: {
                        Authorization: `Bearer ${workerKey}`,
                        'Content-Type': 'application/json'
                    },
                    responseType: 'arraybuffer',
                    timeout: 180000
                }
            )
        } else {
            const seed = Math.floor(Math.random() * 2147483647)
            const promptUrl = encodeURIComponent(prompt)
            const pollinationsKey = process.env.POLLINATIONS_API_KEY
            const pollinationsUrl = pollinationsKey
                ? 'https://gen.pollinations.ai/image'
                : 'https://image.pollinations.ai/prompt'
            const pollinationsHeaders = pollinationsKey
                ? { Authorization: `Bearer ${pollinationsKey}` }
                : {}
            const modelParameter = pollinationsKey ? '' : '&model=sana'

            response = await axios.get(
                `${pollinationsUrl}/${promptUrl}?width=768&height=768&nologo=true&seed=${seed}${modelParameter}`,
                {
                    responseType: 'arraybuffer',
                    timeout: 120000,
                    headers: pollinationsHeaders
                }
            )
        }

        const resultImage = `data:${mimeType};base64,${Buffer.from(response.data).toString('base64')}`

        return res.json({
            success: true,
            resultImage,
            creditBalance: reservedUser?.creditBalance ?? null
        })
    } catch (error) {
        if (req.userId) {
            await userModel.updateOne(
                { _id: req.userId },
                { $inc: { creditBalance: 1 } }
            )
        }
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
