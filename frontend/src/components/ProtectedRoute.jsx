import { Navigate, Outlet } from "react-router-dom"
import { Menu } from "./Menu"

export function ProtectedRoute() {
    const token = localStorage.getItem('token')

    if (!token) {
        return <Navigate to={'/login'} replace />
    }

    return (
        <>
            <Menu />
            <Outlet />
        </>
    )
}