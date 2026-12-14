import { useQuery } from "@tanstack/react-query"
import { solicitudesPendientes } from "../../api/apiChat"
import { useUser } from "../hooks/useUser"
import { UserCard } from "./UserCard"


export default function SolicitudesChat() {
    const { user } = useUser()

    const { data } = useQuery({
        queryKey: ['solicitudes', user],
        queryFn: () => solicitudesPendientes(user?.user?.id),
        enabled: !!user?.user?.id
    })
    console.log(data)

    return (
        <>
            <div>
                <UserCard user={user?.user}/>
            </div>
        </>
    )
}
