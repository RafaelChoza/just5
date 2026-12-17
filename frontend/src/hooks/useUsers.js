import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../api/usersApi";


export function useUsers() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['users'],
        queryFn: getUsers
    })

    return {
        users: data ?? [],
        isLoading,
        isError
    }
}