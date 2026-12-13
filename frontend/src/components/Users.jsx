
import { useQuery } from "@tanstack/react-query"
import { getUsers } from "../../api/usersApi"


export const Users = () => {

    const { data } = useQuery({
        queryKey: ["users"],
        queryFn: getUsers
    })

    return (
        <>
            <h1>En la página de Usuarios</h1>
            {data?.users?.map((user) => (
                <p className="text-white" key={user.id}>{user.email}</p>
            ))}
        </>
    )
}