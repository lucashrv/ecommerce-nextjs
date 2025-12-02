import z from "zod";
import { msg } from "./_messages";

export const loginSchema = z.object({
  email: z.email({ message: msg.email }).max(255),
  password: z
    .string()
    .min(6, { message: msg.min(6) })
    .max(255),
});

export type LoginSchema = z.infer<typeof loginSchema>;
