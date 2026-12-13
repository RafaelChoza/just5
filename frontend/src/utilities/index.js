export const getUserId = () => {
    const token  = localStorage.getItem('token')

    let userId = null

    if(token) {
        try {
            const payloadBase64 = token.split('.')[1];
            const decodedPayload = JSON.parse(atob(payloadBase64));
            userId = decodedPayload.id;
            return userId
        } catch (error) {
            console.error("El token no tiene un formato válido:", error);
        }
    }
}