import axios from 'axios'

export const createChat = async (user2) => {
    try {
        const token = localStorage.getItem('token')
        const url = import.meta.env.VITE_HOST_URL
        const response = await axios.post(`${url}/chat/create-chat`, { idUser2: user2 }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = response.data
        return data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error de Axios:', error.response?.data || error.message);
        } else {
            console.error('Error inesperado:', error);
        }
        throw error;
    }
}

export const saveMessage = async (mensaje) => {
    try {
        const token = localStorage.getItem('token')
        const url = import.meta.env.VITE_HOST_URL
        const response = await axios.post(`${url}/chat/create-message`, mensaje, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = response.data
        return data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error de Axios:', error.response?.data || error.message);
        } else {
            console.error('Error inesperado:', error);
        }
        throw error;
    }
}

export const getMessages = async (chatId) => {
    try {
        const token = localStorage.getItem("token");
        const url = import.meta.env.VITE_HOST_URL;

        const response = await axios.get(
            `${url}/chat/mensajes/${chatId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response.data;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                "Error de Axios:",
                error.response?.data || error.message
            );
        } else {
            console.error("Error inesperado:", error);
        }

        throw error;
    }
};

export const getChatsByUserId = async (userId) => {
    try {
        const token = localStorage.getItem("token");
        const url = import.meta.env.VITE_HOST_URL
        const response = await axios.get(`${url}/chat/userChats/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = response.data
        return data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error de Axios:', error.response?.data || error.message);
        } else {
            console.error('Error inesperado:', error);
        }
        throw error;
    }
}

export const solicitudesPendientes = async (userId) => {
    try {
        const token = localStorage.getItem('token')
        const url = import.meta.env.VITE_HOST_URL
        const response = await axios.get(`${url}/chat/solicitudes/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = response.data
        console.log(data)
        return data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error de Axios:', error.response?.data || error.message);
        } else {
            console.error('Error inesperado:', error);
        }
        throw error;
    }
}