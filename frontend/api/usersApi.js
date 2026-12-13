import axios from 'axios'

export const getUsers = async () => {
    try {
        const token = localStorage.getItem('token')
        const url = 'http://localhost:3000'
        const response = await axios.get(`${url}/user/getUsers`, {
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

export const getUserById = async (id) => {
    try {
        const token  = localStorage.getItem('token')
        const url = `http://localhost:3000`
        const response = await axios.get(`${url}/user/${id}`, {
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