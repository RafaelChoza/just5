import { DataTypes } from "sequelize";
import db from '../config/db.js'

const Chat = db.define('Chat', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idUser1: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    idUser2: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'aceptado', 'rechazado'),
        allowNull: false,
        defaultValue: 'pendiente'
    }
})

export default Chat