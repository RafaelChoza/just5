export const Spinner = () => {
    return (
        <div className="flex flex-row justify-center items-center gap-2 w-full min-h-screen">
            <div className="h-1 w-1 bg-blue-100 rounded-full animate-ping [animation-delay:-0.7s]"></div>
            <div className="h-2 w-2 bg-blue-200 rounded-full animate-ping [animation-delay:-0.6s]"></div>
            <div className="h-3 w-3 bg-blue-300 rounded-full animate-ping [animation-delay:-0.5s]"></div>
            <div className="h-4 w-4 bg-blue-400 rounded-full animate-ping [animation-delay:-0.4s]"></div>
            <div className="h-5 w-5 bg-blue-500 rounded-full animate-ping [animation-delay:-0.3s]"></div>
            <div className="h-4 w-4 bg-blue-600 rounded-full animate-ping [animation-delay:-0.2s]"></div>
            <div className="h-3 w-3 bg-blue-700 rounded-full animate-ping [animation-delay:-0.1s]"></div>
            <div className="h-2 w-2 bg-blue-800 rounded-full animate-ping"></div>
        </div>
    )
}
