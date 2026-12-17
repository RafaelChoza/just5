import { Op } from "sequelize"
import User from "../models/User.js"
import Chat from "../models/Chat.js"
import { desencriptar, encriptar } from "../utils/encryption.js"
import Mensaje from "../models/Mensaje.js"

export const crearChat = async (req, res) => {
    const idUser1 = req.user.id
    const { idUser2 } = req.body

    try {
        if (idUser1 === Number(idUser2)) {
            return res.status(400).json({
                error: "No se puede crear un chat con uno mismo"
            })
        }

        if (!Number.isInteger(idUser2) || idUser2 <= 0) {
            return res.status(400).json({ error: "El idUser2 debe ser un número entero válido" })
        }

        const user1 = await User.findByPk(idUser1)
        const user2 = await User.findByPk(idUser2)

        if (!user1 || !user2) {
            return res.status(404).json({
                error: "No se puede crear chat por inexistencia de usuarios"
            })
        }

        // Buscar si ya existe un chat entre ambos en cualquier orden
        let chat = await Chat.findOne({
            where: {
                [Op.or]: [
                    { idUser1: idUser1, idUser2: idUser2 },
                    { idUser1: idUser2, idUser2: idUser1 }
                ]
            }
        })

        // Si no existe, lo creamos en MySQL
        if (!chat) {
            chat = await Chat.create({
                idUser1,
                idUser2
            })
        }

        return res.status(200).json(chat)

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            error: "Error al crear el chat"
        })
    }
}

export const createMessage = async (req, res) => {
    const idEmisor = Number(req.user.id);
    const { chatId, text } = req.body;

    try {
        if (!text?.trim()) {
            return res.status(400).json({
                error: "El mensaje no puede estar vacío"
            });
        }

        const chat = await Chat.findByPk(chatId);

        if (
            !chat ||
            (
                Number(chat.idUser1) !== idEmisor &&
                Number(chat.idUser2) !== idEmisor
            )
        ) {
            return res.status(403).json({
                error: "No tienes permiso para enviar mensajes en este chat"
            });
        }

        // Encriptar el mensaje
        const textoEncriptado = encriptar(text);

        const nuevoMensaje = await Mensaje.create({
            chatId,
            idEmisor,
            text: textoEncriptado
        });

        // Devolver el mensaje sin encriptar al frontend
        return res.status(201).json({
            ...nuevoMensaje.toJSON(),
            text
        });

    } catch (error) {
        console.error("Error al guardar mensaje:", error);

        return res.status(500).json({
            error: `Error en el servidor: ${error.message}`
        });
    }
};

export const getMessagesChatId = async (req, res) => {
    const chatId = req.params.chatId;
    const idUser = Number(req.user.id);

    try {
        const chat = await Chat.findByPk(chatId);

        if (
            !chat ||
            (
                Number(chat.idUser1) !== idUser &&
                Number(chat.idUser2) !== idUser
            )
        ) {
            return res.status(403).json({
                error: "No tienes permisos para ver los mensajes de este chat"
            });
        }

        const mensajes = await Mensaje.findAll({
            where: { chatId },
            order: [['createdAt', 'ASC']]
        });

        const mensajeDesencriptados = mensajes.map((mensaje) => ({
            ...mensaje.toJSON(),
            text: desencriptar(mensaje.text)
        }));

        return res.status(200).json(mensajeDesencriptados);

    } catch (error) {
        console.error("Error al consultar mensajes:", error);

        return res.status(500).json({
            error: `Error en el servidor: ${error.message}`
        });
    }
};

export const chatsByUser = async (req, res) => {
    try {
        const userId = Number(req.params.userId)
        const authenticatedUserId = req.user.id

        if (userId !== authenticatedUserId) {
            return res.status(401).json({ message: "No tienes autorización de obtener los chats" })
        }

        const user = await User.findByPk(userId, {
            attributes: { exclude: ['password'] }
        })

        if (!user) {
            return res.status(404).json({
                error: `No se encuentra el usuario con el id: ${userId}`
            })
        }

        const chats = await Chat.findAll({
            where: {
                [Op.or]: [
                    { idUser1: userId },
                    { idUser2: userId }
                ],
                estado: 'aceptado'
            },
            include: [
                {
                    model: User,
                    as: 'usuario1',
                    attributes: ['id', 'email']
                },
                {
                    model: User,
                    as: 'usuario2',
                    attributes: ['id', 'email']
                }
            ],
            order: [['updatedAt', 'DESC']]
        })

        const listaChats = chats.map(chat => {
            const soyUser1 = chat.idUser1 === userId
            const otroUsuario = soyUser1 ? chat.usuario2 : chat.usuario1

            return {
                chatId: chat.id,
                estado: chat.estado,
                otroUsuario: {
                    id: otroUsuario?.id,
                    email: otroUsuario?.email
                }
            }
        })

        return res.json(listaChats)
    } catch (error) {
        console.error("Error al consultar mensajes:", error);

        return res.status(500).json({
            error: `Error en el servidor: ${error.message}`
        });
    }

}

export const solicitudesPendientes = async (req, res) => {
    console.log("ID recibido por params:", req.params.userId);
    console.log("ID autenticado:", req.user.id);
    try {
        const idUser = Number(req.params.userId)
        const authenticatedUser = req.user.id

        if (idUser !== authenticatedUser) {
            return res.status(401).json({ error: 'No tienes permiso para obtener los chats' })
        }

        const chats = await Chat.findAll({
            where: {
                idUser2: idUser,
                estado: 'pendiente'
            },
            include: [
                {
                    model: User,
                    as: 'usuario1',
                    attributes: ['id', 'email']
                }
            ],
            order: [['createdAt', 'DESC']]
        })

        const solicitudes = chats.map(chat => ({
            chatId: chat.id,
            estado: chat.estado,
            usuario: {
                id: chat.usuario1?.id,
                email: chat.usuario1?.email
            }
        }))
        return res.status(200).json(solicitudes)
    } catch (error) {
        console.error("Error al consultar mensajes:", error);

        return res.status(500).json({
            error: `Error en el servidor: ${error.message}`
        });
    }
}