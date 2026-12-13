import express from 'express'
import { login, logout, register } from '../controllers/authController.js'
import { validateSchema } from '../middlewares/validateSchema.js'
import { loginSchema, registerSchema } from '../schemas/authSchema.js'
import { authenticate } from '../middlewares/authenticate.js'

const authRouter = express.Router()

authRouter.post('/register', validateSchema(registerSchema), register)
authRouter.post('/login', validateSchema(loginSchema), login)
authRouter.post('/logout', authenticate, logout)

export default authRouter