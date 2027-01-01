import 'dotenv/config'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import userModel from '../models/userModel.js'

const email = 'test@imagify.local'
const password = 'TestPass123!'

if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing')
}

await mongoose.connect(process.env.MONGODB_URI, {
    dbName: 'imagify'
})

const passwordHash = await bcrypt.hash(password, 10)

await userModel.findOneAndUpdate(
    { email },
    {
        $set: {
            name: 'Imagify Test Admin',
            email,
            password: passwordHash,
            creditBalance: 999999,
            role: 'admin'
        }
    },
    {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
    }
)

console.log('Test admin user ready')
console.log(`Email: ${email}`)
console.log(`Password: ${password}`)
console.log('Credits: 999999')
console.log('Role: admin')

await mongoose.disconnect()
