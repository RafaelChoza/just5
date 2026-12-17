import { useQuery } from "@tanstack/react-query";
import { getUserId } from "../utilities";
import { getUserById } from "../../api/usersApi";


export function useUser() {
    const userId = getUserId()

    const {data} = useQuery({
        queryKey: ["user", userId],
        queryFn: () => getUserById(userId),
        enabled: !!userId
    })

    return {
        user: data ?? []
    }
}