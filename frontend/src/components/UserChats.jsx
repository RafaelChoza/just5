import { useQuery } from "@tanstack/react-query"
import { getChatsByUserId } from "../../api/apiChat"


export default function UserChats({user}) {
    const { data } = useQuery({
        queryKey: ["chats", user?.user?.id],
        queryFn: () => getChatsByUserId(user?.user?.id),
        enabled: !!user?.user?.id
    })
    console.log(data)
  return (
    <>
        <h1 className="">Tus contactos {user?.user?.email}</h1>
    </>
  )
}
