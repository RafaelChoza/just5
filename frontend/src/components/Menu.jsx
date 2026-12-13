import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { logout } from "../../api/authApi"
import { socket } from "../socket"


export function Menu() {
    const navigate = useNavigate()

    const { mutate } = useMutation({
        mutationFn: logout,
        onError: (error) => {
            console.error(error)
        },
        onSuccess: (data) => {
            socket.disconnect()
            navigate("/login")
        }
    })

    return (
        <>
            <div className="p-3 flex justify-end">
                <button
                    className="bg-orange-500 text-white font-bold px-3 py-2 rounded-sm hover:bg-orange-800
                     active:scale-95"
                     onClick={() => mutate()}
                >Logout</button>
            </div>
        </>
    )
}