"use client";

import { FormEvent } from "react";
import { signIn } from "next-auth/react";

export default function Login() {
  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const email = form.get("email") ?? "";
    const password = form.get("password") ?? "";

    await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/",
    });
  };

  return (
    <form onSubmit={handleLogin}>
      <label>Email</label>
      <input name="email" placeholder="Email" required />

      <label>Senha</label>
      <input name="password" type="password" placeholder="Senha" required />

      <button type="submit">Entrar</button>
    </form>
  );
}
