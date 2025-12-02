// Schema zod error messages
export const msg = {
  min: (n: number) => `Senha deve ter pelo menos ${n} caracteres`,
  max: (n: number) => `Senha deve ter no máximo ${n} caracteres`,
  required: "Campo obrigatório",
  email: "Deve conter um email válido",
};
