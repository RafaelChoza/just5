import { io } from 'socket.io-client'

export const socket = io(import.meta.env.VITE_HOST_URL, {
    autoConnect: false
})

socket.on("connect_error", (error) => {
    console.error("ERROR DE SOCKET:", error.message);
});