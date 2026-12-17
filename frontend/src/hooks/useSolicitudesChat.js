import { useQuery } from "@tanstack/react-query";
import { solicitudesPendientes } from "../../api/apiChat";
import { useUser } from "./useUser";


export function useSolicitudesChat() {
    const { user } = useUser()
    const userId = user?.user?.id;
    console.log(user)
    const { data, isLoading, isError } = useQuery({
        queryKey: ['solicitudes', userId],
        queryFn: () => solicitudesPendientes(userId),
        enabled: !!userId
    })

    return {
        solicitudes: data ?? [],
        isLoading,
        isError
    }
}