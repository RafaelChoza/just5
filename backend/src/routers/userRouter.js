import { getUserById, getUsers } from '../controllers/userController.js'
import express from 'express'
import { authenticate } from '../middlewares/authenticate.js'

const userRouter = express.Router()

userRouter.get('/getUsers', authenticate, getUsers)
userRouter.get('/:id', authenticate, getUserById)

export default userRouter
