import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

const createToken = (userId) => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is missing from server/.env')
    }

    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    })
}

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and password are required'
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters'
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const existingUser = await userModel.findOne({ email: normalizedEmail })

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        })

        return res.status(201).json({
            success: true,
            token: createToken(user._id),
            user: {
                name: user.name,
                email: user.email,
                creditBalance: user.creditBalance,
                role: user.role
            }
        })
    } catch (error) {
        console.error('registerUser error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to create account'
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email?.trim() || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            })
        }

        const user = await userModel.findOne({
            email: email.trim().toLowerCase()
        })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }

        const passwordMatches = await bcrypt.compare(password, user.password)

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }

        return res.json({
            success: true,
            token: createToken(user._id),
            user: {
                name: user.name,
                email: user.email,
                creditBalance: user.creditBalance,
                role: user.role
            }
        })
    } catch (error) {
        console.error('loginUser error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to login'
        })
    }
}

const getUserCredits = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId).select(
            'name email creditBalance role'
        )

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        return res.json({
            success: true,
            user: {
                name: user.name,
                email: user.email,
                creditBalance: user.creditBalance,
                role: user.role
            }
        })
    } catch (error) {
        console.error('getUserCredits error:', error)
        return res.status(500).json({
            success: false,
            message: 'Unable to load user credits'
        })
    }
}

export {
    registerUser,
    loginUser,
    getUserCredits
}
