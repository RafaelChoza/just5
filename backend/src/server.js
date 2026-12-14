import express from 'express'
import authRouter from '../src/routers/authRouter.js'
import db from '../src/config/db.js'
import userRouter from './routers/userRouter.js'
import { Server } from 'socket.io'
import http from 'http'
import cors from 'cors'
import './models/index.js'
import chatRouter from './routers/chatRouter.js'
import { authenticateSocket } from './middlewares/authenticateSocket.js'


const app = express()

const server = http.createServer(app)


app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json())

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
})



//Guardamos "io" en Express para usarlo dentro de tus controladores (createMessage)
app.set('io', io)

app.use('/auth', authRouter)
app.use('/user', userRouter)
app.use('/chat', chatRouter)

io.use(authenticateSocket)

const usuariosOnline = new Map()
const usuariosEnChat = new Map()

io.on('connection', (socket) => {
    console.log("CLIENTE CONECTADO:", socket.id);
    console.log("Usuario autenticado:", socket.user.id);

    socket.on("connect", () => {
        console.log("Socket conectado:", socket.id);
    });

    socket.on("connect_error", (error) => {
        console.error("Error Socket.IO:", error.message);
    });

    socket.on("disconnect", (reason) => {
        console.log("Socket desconectado:", reason);
    });

    socket.on('usuario-conectado', (userId) => {
        usuariosOnline.set(userId, socket.id)
        socket.userId = userId

        io.emit('usuarios-en-linea', [...usuariosOnline.keys()])
    })

    socket.on('unirse_chat', (chatId) => {
        socket.join(`chat_${chatId}`);

        console.log(`Socket ${socket.id} entró a la sala chat_${chatId}`);
    });

    socket.on('enviar_mensaje', (datos) => {
        console.log("Mensaje recibido:", datos);

        io.to(`chat_${datos.chatId}`).emit('recibir_mensaje', datos);
    });

    socket.on('escribiendo', (datos) => {
        socket.to(`chat_${datos.chatId}`).emit('usuario_escribiendo', datos);
    });

    socket.on('dejo_escribir', (datos) => {
        socket.to(`chat_${datos.chatId}`).emit('usuario_dejo_escribir');
    });

    socket.on('disconnect', () => {
        usuariosOnline.delete(socket.userId)
        io.emit('usuarios-en-linea', [...usuariosOnline.keys()])
        console.log(`Usuario desconectado: ${socket.id}`);
    });
});


async function conectarDB() {
    try {
        await db.authenticate()
        await db.sync({alter: true}) // Crea automáticamente las tablas si tienes modelos definidos
        console.log('Conexión exitosa a MySQL')
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error)
    }
}

conectarDB()


export default server