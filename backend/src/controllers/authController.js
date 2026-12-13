import User from '../models/User.js'
import { checkPasswords, generarToken, hashPassword, tokenBlackList } from '../utils/index.js'

export const register = async (req, res) => {
    const { email, password } = req.body

    try {
        const userExist = await User.findOne({ where: { email } })

        if (userExist) {
            const error = new Error("El correo ya esta registrado")
            return res.status(409).json({
                error: error.message
            })
        }

        const hashedPassword = await hashPassword(password)
        const user = req.body
        user.password = hashedPassword

        await User.create(user)

        return res.status(201).json({
            message: "Usuario creado correctamente"
        })

    } catch (error) {
        res.status(500).json({
            error: `Hubo un error en el servisor ${error.message}`
        })
    }
}

export const login = async (req, res) => {
    const {email, password} = req.body
    try {
        const user = await User.findOne({where: {email}})

        if(!user) {
            return res.status(404).json({
                error: "El usuario no existe en la base de datos"
            })
        }
        const passwordCorrect = checkPasswords(password, user.password)
        if(!passwordCorrect) {
            return res.status(401).json({
                error: "Las credenciales no son validas"
            })
        }

        const token = generarToken({id: user.id})

        return res.status(200).json({
            message: "Login exitoso",
            token
        })
    } catch (error) {
        return res.status(500).json({error: `Hubo un error en el servidor: ${error.message}`})
    }
}

export const logout =  (req, res) => {
    const token = req.headers.authorization?.split(" ")[1]

    if(!token) {
        return res.status(401).json({
            message: 'No hay token que inactivar'
        })
    }

    tokenBlackList.add(token)

    return res.status(200).json({
        message: 'Sesión cerrada'
    })
}