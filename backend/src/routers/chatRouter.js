import { chatsByUser, crearChat, createMessage, getMessagesChatId, solicitudesPendientes } from "../controllers/chatController.js";
import express from 'express'
import { authenticate } from "../middlewares/authenticate.js";
import { validateSchema } from "../middlewares/validateSchema.js"; 
import { createMessageSchema } from "../schemas/chatSchema.js";

const chatRouter = express.Router()

chatRouter.post('/create-chat', authenticate, crearChat)
chatRouter.post('/create-message', authenticate, validateSchema(createMessageSchema), createMessage)
chatRouter.get('/mensajes/:chatId', authenticate, getMessagesChatId)
chatRouter.get('/userChats/:userId', authenticate, chatsByUser)
chatRouter.get('/solicitudes/:userId', authenticate, solicitudesPendientes)

export default chatRouter
