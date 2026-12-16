import { io } from 'socket.io-client'

export const socket = io(import.meta.env.VITE_HOST_URL, {
    autoConnect: false,
    auth: (cb) => {
        cb({token: localStorage.getItem('token')})
    }
})

socket.on("connect_error", (error) => {
    console.error("ERROR DE SOCKET:", error.message);
});