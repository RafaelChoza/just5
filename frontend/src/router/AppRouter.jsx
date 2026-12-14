import { Route, Routes } from "react-router-dom";
import { Register } from "../components/Register";
import { Timer } from "../components/Timer"
import { Main } from "../components/Main";
import { Chat } from '../components/Chat'
import { Login } from '../components/Login'
import { Spinner } from "../components/Spinner";
import { Users } from "../components/Users";
import { Loby } from "../components/Loby";
import { ProtectedRoute } from '../components/ProtectedRoute'
import UserChats from "../components/UserChats";
import SolicitudesChat from "../components/SolicitudesChat";

export function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/timer" element={<Timer />} />
                <Route path="/chat/:chatId" element={<Chat />} />
                <Route path="/spinner" element={<Spinner />} />
                <Route path="/users" element={<Users />} />
                <Route path="/loby" element={<Loby />} />
                <Route path="/chats/user/:userId" element={<UserChats />} />
                <Route path="/solicitudes/user/:userId" element={<SolicitudesChat />} />
            </Route>

        </Routes>
    )
}