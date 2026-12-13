import server from './server.js'

const port = process.env.PORT || 3000

server.listen(port, () => {
    console.log(`Servidor trabajando correctamente en el puerto ${port}`)
})