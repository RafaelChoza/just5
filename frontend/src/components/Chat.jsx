import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserId } from "../utilities";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getUserById } from "../../api/usersApi"
import { saveMessage, getMessages } from "../../api/apiChat";
import { socket } from "../socket";



export function Chat() {
    const { chatId } = useParams();
    const userId = getUserId();
    const [mensaje, setMensaje] = useState("");
    const [usuarioEscribiendo, setUsuarioEscribiendo] = useState(null)
    const [usuariosConectados, setUsuariosConectados] = useState([])

    const queryClient = useQueryClient()

    const { data: dataUser } = useQuery({
        queryKey: ['user', userId],
        queryFn: () => getUserById(userId),
        enabled: !!userId
    })

    const { data: mensajes = [], isLoading } = useQuery({
        queryKey: ["messages", chatId],
        queryFn: () => getMessages(chatId),
        enabled: !!chatId
    });

    const userEmail = dataUser?.user?.email

    // Referencia para hacer scroll automático al último mensaje
    const mensajesEndRef = useRef(null);
    //Referencia para controlar cuándo dejar de mostrar "Escribiendo..."
    const typingTimeoutRef = useRef(null);

    useEffect(() => {
        if (!chatId) return;
        console.log("Se ejecutó el useEffect del Chat");

        const manejarMensaje = (nuevoMensaje) => {
            console.log("Mensaje recibido por Socket.IO:", nuevoMensaje);

            queryClient.setQueryData(
                ["messages", chatId],
                (mensajesActuales = []) => {
                    const yaExiste = mensajesActuales.some(
                        (msg) => msg.id === nuevoMensaje.id
                    );

                    if (yaExiste) return mensajesActuales;

                    return [...mensajesActuales, nuevoMensaje];
                }
            );
        };

        const manejarEscribiendo = (datos) => {
            if (Number(datos.senderId) === Number(userId)) return;

            setUsuarioEscribiendo(datos.userEmail || "Alguien");
        };

        const manejarDejoEscribir = () => {
            setUsuarioEscribiendo(null);
        };

        const manejarUsuariosConectados = (lista) => {
            setUsuariosConectados(lista);
            console.log("Usuarios conectados:", lista);
        };

        const unirseASala = () => {
            socket.emit("unirse_chat", chatId)
            socket.emit("usuario-conectado", userId)
        }

        socket.on("recibir_mensaje", manejarMensaje);
        socket.on("usuario_escribiendo", manejarEscribiendo);
        socket.on("usuario_dejo_escribir", manejarDejoEscribir);
        socket.on('usuarios-en-linea', manejarUsuariosConectados)
        socket.on("connect", unirseASala)

        if(!socket.connected) {
            socket.connect()
        } else {
            unirseASala()
        }

        return () => {
            socket.off("recibir_mensaje", manejarMensaje);
            socket.off("usuario_escribiendo", manejarEscribiendo);
            socket.off("usuario_dejo_escribir", manejarDejoEscribir);
            socket.off('usuarios-en-linea', manejarUsuariosConectados)
            socket.off("connect", unirseASala)
        };

    }, [chatId, queryClient, userId]);

    // Baja el scroll automáticamente cada vez que cambia la lista de mensajes
    useEffect(() => {
        mensajesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [mensajes, usuarioEscribiendo]);

    function handleInputChange(e) {
        setMensaje(e.target.value);

        // Avisar al servidor que estoy escribiendo
        socket.emit("escribiendo", { chatId, userEmail, senderId: userId });

        // Si ya había un temporizador corriendo, lo reiniciamos
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }

        // Si pasan 1.5 segundos sin teclear, avisar que dejé de escribir
        typingTimeoutRef.current = setTimeout(() => {
            socket.emit("dejo_escribir", { chatId });
        }, 1500);
    }



    const { mutate, isPending } = useMutation({
        mutationFn: saveMessage,

        onError: (err) => {
            console.error("Error al guardar:", err);
            console.error("Respuesta del servidor:", err.response?.data);
        },

        onSuccess: (data) => {

            socket.emit("enviar_mensaje", data);
            setMensaje("");
        }
    });

    function enviarMensaje(e) {
        e.preventDefault();

        if (!mensaje.trim()) return;

        // Cancelar el temporizador de escritura
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }

        // Avisar que el usuario dejó de escribir
        socket.emit("dejo_escribir", { chatId });

        // Construir el objeto según el modelo Sequelize
        const nuevoMensaje = {
            chatId,
            idEmisor: userId,
            text: mensaje.trim()
        };

        // Guardar el mensaje mediante Axios
        mutate(nuevoMensaje);
    }

    return (
        <div className="max-w-md mx-auto mt-10 bg-gray-900 text-white p-4 rounded-xl shadow-lg">
            <div className="border-b border-gray-800 pb-2 mb-3">
                <h2 className="text-lg font-semibold">Sala de Chat #{chatId}</h2>
                {/* Indicador visual debajo del título */}

            </div>

            <div className="h-[60dvh] sm:h-[65vh] overflow-y-auto space-y-2 mb-4 p-3 border border-gray-700 rounded-lg flex flex-col">
                {isLoading ? (
                    <p>Cargando mensajes...</p>
                ) : (
                    mensajes.map((msg) => {
                        const esMio = Number(msg.idEmisor) === Number(userId);

                        return (
                            <div
                                key={msg.id}
                                className={`p-2.5 rounded-lg max-w-[75%] ${esMio
                                    ? "bg-emerald-600 text-white ml-auto rounded-br-none"
                                    : "bg-gray-700 text-gray-100 mr-auto rounded-bl-none"
                                    }`}
                            >
                                <p className="text-yellow-300 font-bold">{dataUser?.user?.email}</p>
                                <p className="text-sm">{msg.text}</p>

                                <span className="text-[10px] text-gray-200 block text-right mt-1">
                                    {msg.createdAt
                                        ? new Date(msg.createdAt).toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })
                                        : ""}
                                </span>
                            </div>
                        );
                    })
                )}
                <div ref={mensajesEndRef} />
                <div className="h-4">
                    {usuarioEscribiendo && (
                        <p className="text-xs text-emerald-400 italic animate-pulse">
                            {usuarioEscribiendo} está escribiendo...
                        </p>
                    )}
                </div>
            </div>

            <form onSubmit={enviarMensaje} className="flex gap-2">
                <input
                    type="text"
                    value={mensaje}
                    onChange={handleInputChange}
                    placeholder="Escribe un mensaje..."
                    className="flex-1 bg-gray-800 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 px-4 py-2 rounded-lg"
                >
                    {isPending ? "Enviando..." : "Enviar"}
                </button>
            </form>
        </div>
    );
}
