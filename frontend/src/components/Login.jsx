import { useState } from "react";
import { useMutation } from '@tanstack/react-query'
import { login } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import { socket } from "../socket";

export function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate()

  const { mutate } = useMutation({
    mutationFn: login,
    onError: (err) => {
      console.error("Fallo al iniciar sesión:", err);
    },
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem('token', data.token)

        socket.auth = {
          token: data.token
        }

        socket.connect()
      }

      navigate('/loby')
    }
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(formData)
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-cyan-950 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Ingresar a Cuenta</h1>
          <p className="text-sm text-slate-500 mt-2">
            Ingresa tu correo y tu password
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="ejemplo@correo.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              name="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition cursor-pointer"
          >
            Registrarse
          </button>
        </form>
      </div>
    </main>
  );
}
