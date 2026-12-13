import { email, z } from 'zod'

export const registerSchema = z.object({
    email: z.email({
        error: (issue) => {
            if(!issue.input) {
                return "El email es obligatorio"
            }
            return "El formato de email no es valido"
        }
    }),
    password: z.string({error: "El password es obligatorio"})
        .min(6, "El password debe ser minimo 6 caracteres"),
    confirmPassword: z.string({
        error: (issue) => !issue.input ? "Confirma tu password" : "La conformacion debe ser texto"
    }),
    gender: z.enum(['masculino', 'femenino', 'otro'], {
        error: (issue) => {
            if(!issue.input) {
                return "El genero es obligatorio"
            }
            return "El genero solo puede ser masculino, femenino u otro"
        }
    })
}).refine((data) => data.password === data.confirmPassword, {
    message: "Los passwords no coinciden",
    path: ["confirmPassword"]
})

export const loginSchema = z.object({
    email: z.email({
        error: (issue) => !issue.input ? "El email es obligatorio" : "El email no es valido"
    }),
    password: z.string({error: "El password es obligatorio"})
})