import z from "zod";

export const loginSchema = z.object({
  email: z
    .email({ message: "Deve conter um email válido" })
    .min(1, { message: "Campo obrigatório" })
    .max(255),
  password: z
    .string()
    .min(6, { message: "Senha deve ter pelo menos 6 caracteres" })
    .max(255),
});

export type LoginSchema = z.infer<typeof loginSchema>;
