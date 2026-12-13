import User from '../models/User.js'

export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        })
        return res.status(200).json({
            users
        })
    } catch (error) {
        return res.status(500).json({
            error: `Error en el servidor ${error.message}`
        })
    }
}

export const getUserById = async (req, res) => {
    const { id } = req.params
    try {
        const user = await User.findByPk(id, {
            attributes: {exclude: ['password']}
        })

        if(!user) {
            return res.status(404).json({
                error: `No se encuentra el usuario con el id: ${id}`
            })
        }

        return res.status(200).json({
            user
        })
    } catch (error) {
        return res.status(500).json({
            error: `Error en el servidor ${error.message}`
        })
    }
}