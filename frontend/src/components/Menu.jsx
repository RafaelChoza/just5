import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { logout } from "../../api/authApi"
import { socket } from "../socket"
import { useUser } from "../hooks/useUser"
import { Link } from 'react-router-dom'

export function Menu() {
    const navigate = useNavigate()

    const { user } = useUser()

    const { mutate } = useMutation({
        mutationFn: logout,
        onError: (error) => {
            console.error(error)
        },
        onSuccess: () => {
            socket.disconnect()
            navigate("/login")
        }
    })

    return (
        <>
            <div className="p-3 flex justify-end space-x-6">
                <Link 
                    className="text-white flex items-center" 
                    to={`/chats/user/${user?.user?.id}`}
                >Contactos</Link>
                <Link 
                    to={"/profile"} 
                    className="text-white flex items-center"
                >{user?.user?.email}</Link>
                <button
                    className="bg-orange-500 text-white font-bold px-3 py-2 rounded-sm hover:bg-orange-800
                     active:scale-95"
                     onClick={() => mutate()}
                >Logout</button>
            </div>
        </>
    )
}