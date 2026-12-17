import { useQuery } from "@tanstack/react-query"
import { getChatsByUserId } from "../../api/apiChat"


export default function UserChats({ user }) {
  const { data } = useQuery({
    queryKey: ["chats", user?.user?.id],
    queryFn: () => getChatsByUserId(user?.user?.id),
    enabled: !!user?.user?.id
  })

  const contacts = data ?? []

  return (
    <>
      {contacts.length > 0 ? (
        <h1>Tus contactos {user?.user?.email}</h1>
      ) : (
        <h1>No tienes contactos</h1>
      )}
    </>
  );
}
