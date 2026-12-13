import crypto from 'crypto'

const ALGORITMO = 'aes-256-gcm'

const CLAVE_SECRETA = Buffer.from(process.env.CHAT_SECRET_KEY, 'hex')

export function encriptar(textoPlano) {
    // 1. Generamos un Vector de Inicialización (IV) aleatorio de 12 bytes
    // Esto hace que si alguien escribe "Hola" dos veces, en la BD se guarden distinto
    const iv = crypto.randomBytes(12)

    // 2. Creamos el cifrador con el algoritmo, la clave y el IV
    const cipher = crypto.createCipheriv(ALGORITMO, CLAVE_SECRETA, iv)

    // 3. Ciframos el texto
    let cifrado = cipher.update(textoPlano, 'utf8', 'hex')
    cifrado += cipher.final('hex')

    // 4. Obtenemos la etiqueta de seguridad (garantiza que nadie altere el texto en la BD)
    const authTag = cipher.getAuthTag().toString('hex')

    // 5. Unimos las 3 partes separadas por ":" para guardarlas en una sola columna TEXT
    return `${iv.toString('hex')}:${authTag}:${cifrado}`
}

export function desencriptar(textoCifrado) {
    // 1. Separamos las 3 partes que guardamos antes
    const [ivHex, authTagHex, cifradoHex] = textoCifrado.split(':')

    // 2. Creamos el descifrador usando exactamente el mismo IV y clave
    const decipher = crypto.createDecipheriv(
        ALGORITMO,
        CLAVE_SECRETA,
        Buffer.from(ivHex, 'hex')
    )

    // 3. Verificamos la etiqueta de autenticidad
    decipher.setAuthTag(Buffer.from(authTagHex, 'hex'))

    // 4. Revertimos el texto a formato legible
    let textoOriginal = decipher.update(cifradoHex, 'hex', 'utf8')
    textoOriginal += decipher.final('utf8')

    return textoOriginal
}