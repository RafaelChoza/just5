

import User from '../models/User.js'
import jwt from 'jsonwebtoken'

export const authenticateSocket = async (socket, next) => {
    try {
        console.log("1. Middleware ejecutado");

        const token = socket.handshake.auth.token;

        console.log("2. Token recibido:", token ? "SÍ" : "NO");

        if (!token) {
            return next(new Error("No se recibió el token"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("3. Token verificado:", decoded);

        const user = await User.findByPk(decoded.id, {
            attributes: ['id', 'email']
        });

        if (!user) {
            return next(new Error("Usuario no encontrado"));
        }

        socket.user = user;

        console.log("4. Usuario autenticado:", user.id);

        next();

    } catch (error) {
        console.error("ERROR EN AUTH SOCKET:", error.message);
        next(new Error("Token inválido o expirado"));
    }
}