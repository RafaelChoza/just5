import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export async function hashPassword(password) {
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    return hashedPassword
}

export async function checkPasswords( password1, password2) {
    return await bcrypt.compare(password1, password2)
}

export function generarToken(payload) {
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '30d'
    })
    return token
}

export const tokenBlackList = new Set()