import User from '../models/User.js'
import jwt from 'jsonwebtoken'
import { tokenBlackList } from '../utils/index.js'

export const authenticate = async (req, res, next) => {
    const bearer = req.headers.authorization

    if(!bearer || !bearer.startsWith('Bearer ')) {
        return res.status(401).json({
            error: "No autorizado, token no proporcionado o invalido"
        })
    }

    const [, token] = bearer.split(' ')

    if(tokenBlackList.has(token)) {
        return res.status(401).json({
            error: 'El token esta inhabilitado, vuelve a loguearte'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user  = await User.findByPk(decoded.id, {
            attributes: ['id', 'email']
        })

        if(!user) {
            return res.status(401).json({
                error: "Token no valido"
            })
        }

        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({error: "Token no valido o expirado"})
    }
}