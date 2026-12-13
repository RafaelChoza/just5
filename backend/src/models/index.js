import User from './User.js'
import Chat from './Chat.js'
import Mensaje from './Mensaje.js'

//Relciones entre User y Chat
User.hasMany(Chat, {foreignKey: 'idUser1', as: 'chatsIniciados'})
User.hasMany(Chat, {foreignKey: 'idUser2', as: 'chatsRecibidos'})

Chat.belongsTo(User, {foreignKey: 'idUser1', as: 'usuario1'})
Chat.belongsTo(User, {foreignKey: 'idUser2', as: 'usuario2'})

//Relaciones entre Chat y Mensaje
Chat.hasMany(Mensaje, {foreignKey: 'chatId', onDelete: 'CASCADE'})
Mensaje.belongsTo(Chat, {foreignKey: 'chatId'})

//Relaciones entre User y Mensaje
User.hasMany(Mensaje, {foreignKey: 'idEmisor'})
Mensaje.belongsTo(User, {foreignKey: 'idEmisor', as: 'emisor'})

export {User, Chat, Mensaje}