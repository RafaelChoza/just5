import { useMutation } from "@tanstack/react-query";
import { createChat } from "../../api/apiChat";
import { useNavigate } from "react-router-dom";

export function UserCard({ user }) {
    const navigate = useNavigate()
    // Extrae la inicial del correo para el avatar
    const initial = user.email ? user.email.charAt(0).toUpperCase() : "?";

    // Colores suaves según el género
    const avatarColors = {
        masculino: "bg-blue-100 text-blue-600",
        femenino: "bg-pink-100 text-pink-600",
        otro: "bg-purple-100 text-purple-600"
    };

    const avatarStyle = avatarColors[user.gender] || "bg-gray-100 text-gray-600";

    const { mutate } = useMutation({
        mutationFn: createChat,
        onError: (error) => {
            console.error("Fallo al crear chat:", error);
        },
        onSuccess: (data) => {
            navigate(`/chat/${data.id}`)
        }
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        mutate(user.id)
    }

    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
                {/* Cabecera: Avatar y Rol */}
                <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${avatarStyle}`}>
                        {initial}
                    </div>

                    {user.role === "admin" && (
                        <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            Admin
                        </span>
                    )}
                </div>

                {/* Correo y Género */}
                <h3 className="font-semibold text-gray-800 truncate" title={user.email}>
                    {user.email}
                </h3>
                <p className="text-xs text-gray-500 capitalize mt-1">
                    Género: {user.gender}
                </p>
            </div>

            {/* Botón para iniciar chat */}
            <button
                type="button"
                className="mt-5 w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm cursor-pointer"
                onClick={handleSubmit}
            >
                Chatear
            </button>
        </div>
    );
}
