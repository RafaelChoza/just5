import { z } from 'zod';

export const createMessageSchema = z.object({
    chatId: z.coerce
        .number({
            invalid_type_error: "El chatId debe ser un número"
        })
        .int()
        .positive("El chatId es obligatorio"),

    text: z
        .string({
            required_error: "El mensaje no puede ir vacío"
        })
        .trim()
        .min(1, "El mensaje no puede ir vacío")
        .max(1000, "El mensaje no puede superar los 1,000 caracteres")
});