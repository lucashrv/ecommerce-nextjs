"use client";

import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { loginSchema, LoginSchema } from "@/app/_schemas/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";

export default function Login() {
  // const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   const form = new FormData(e.currentTarget);
  //   const email = form.get("email") ?? "";
  //   const password = form.get("password") ?? "";

  //   await signIn("credentials", {
  //     email,
  //     password,
  //     redirect: true,
  //     callbackUrl: "/",
  //   });
  // };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    const { email, password } = data;

    await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Email</label>
      <input placeholder="Email" {...register("email")} />
      {errors?.email && (
        <div className="text-red-500 text-xs">{errors?.email?.message}</div>
      )}

      <label>Senha</label>
      <input type="password" placeholder="Senha" {...register("password")} />
      {errors?.password && (
        <div className="text-red-500 text-xs">{errors?.password?.message}</div>
      )}

      <button type="submit">Entrar</button>
    </form>
  );
}
