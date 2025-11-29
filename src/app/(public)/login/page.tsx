"use client";

import { FormEvent } from "react";
import { signIn } from "next-auth/react";

export default function Login() {
  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/",
    });
  }

  return (
    <form onSubmit={handleLogin}>
      <input name="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Senha" />
      <button type="submit">Entrar</button>
    </form>
  );
}
