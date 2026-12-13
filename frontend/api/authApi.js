import axios from 'axios'

export const login = async (formData) => {
    try {
        const url = import.meta.env.VITE_HOST_URL
        console.log(`${url}/auth/login`)
        const response = await axios.post(`http://localhost:3000/auth/login`, formData)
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

export const register = async (formData) => {
    try {
        const url = import.meta.env.VITE_HOST_URL
        console.log(`${url}/auth/register`)
        const response = await axios.post(`${url}/auth/register`, formData)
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

export const logout = async () => {
    try {
        const url = import.meta.env.VITE_HOST_URL
        const token = localStorage.getItem('token')
        const response = await axios.post(`${url}/auth/logout`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        localStorage.removeItem("token")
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