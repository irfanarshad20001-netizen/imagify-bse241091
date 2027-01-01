import jwt from 'jsonwebtoken'

const auth = (req, res, next) => {
    const token = req.headers.token ||
        req.headers.authorization?.replace(/^Bearer\s+/i, '')

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        })
    }

    if (!process.env.JWT_SECRET) {
        console.error('JWT_SECRET is missing')
        return res.status(500).json({
            success: false,
            message: 'Authentication is not configured'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token'
        })
    }
}

const optionalAuth = (req, res, next) => {
    const token = req.headers.token ||
        req.headers.authorization?.replace(/^Bearer\s+/i, '')

    if (!token) {
        return next()
    }

    if (!process.env.JWT_SECRET) {
        console.error('JWT_SECRET is missing')
        return res.status(500).json({
            success: false,
            message: 'Authentication is not configured'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token'
        })
    }
}

export default auth
export {
    optionalAuth
}
