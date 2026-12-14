export default function Modal({ children, onClose }) {
    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="relative bg-white p-6 rounded-xl shadow-xl">

                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 bg-red-600 font-bold text-white rounded-full w-8 h-8"
                >
                    x
                </button>

                {children}

            </div>

        </div>
    )
}