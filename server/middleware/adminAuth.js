import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

const adminAuth = async (req, res, next) => {
    const secret = req.headers['x-admin-secret']

    if (secret && process.env.ADMIN_SECRET &&
        secret === process.env.ADMIN_SECRET) {
        return next()
    }

    const token = req.headers.token ||
        req.headers.authorization?.replace(/^Bearer\s+/i, '')

    if (!token || !process.env.JWT_SECRET) {
        return res.status(401).json({
            success: false,
            message: 'Admin authentication required'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id).select('role')

        if (!user || user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Admin access required'
            })
        }

        req.userId = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired admin token'
        })
    }
}

export default adminAuth
