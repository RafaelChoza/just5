import { getUserById, getUsers } from "../../api/usersApi"
import { getUserId } from "../utilities"
import { useQuery } from "@tanstack/react-query"
import { UserCard } from "./UserCard"
import UserChats from "./UserChats"
import { useUser } from "../hooks/useUser"
import { useUsers } from "../hooks/useUsers"
import { useSolicitudesChat } from "../hooks/useSolicitudesChat"


export function Loby() {

    const { user } = useUser()
    const { users, isLoading, isError } = useUsers()
    const { solicitudes } = useSolicitudesChat()

    const userId = user?.user?.id

    console.log(solicitudes)

    return (
        <>
            <h1 className="text-white text-center text-3xl md:text-5xl font-bold mt-5 px-4">
                Bienvenido a la aplicacion <span className="text-green-300">{user.email}</span>
            </h1>
            <div className="flex flex-row">
                <div className="mt-8 bg-white rounded-2xl mx-auto p-6">
                    <UserChats user={user}/>
                </div>


                <div className="bg-white rounded-2xl w-11/12 md:w-3/4 max-w-4xl mx-auto mt-8 p-6 md:p-8 shadow-lg">
                    <h2 className="text-center font-bold text-xl mb-5">
                        Usuarios Disponibles para Chatear
                    </h2>

                    {isLoading && (
                        <p className="text-center text-gray-500">Cargando usuarios...</p>
                    )}

                    {/* Contenedor con scroll interno y cuadrícula responsiva */}
                    <div className="max-h-[60vh] overflow-y-auto pr-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {users?.users
                            ?.filter((u) => u.id !== Number(userId))
                            .map((user) => (
                                <UserCard
                                    key={user.id}
                                    user={user}
                                />
                            ))}
                    </div>
                </div>

            </div>


        </>
    )
}
