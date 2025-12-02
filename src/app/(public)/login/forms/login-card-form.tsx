"use client";

import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { loginSchema, LoginSchema } from "@/app/_schemas/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InputError } from "./../../../../components/InputError/index";
import Link from "next/link";

export default function LoginForm() {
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
    <Card className="w-full max-w-sm h-fit">
      <CardHeader>
        <CardTitle className="text-3xl">Entrar</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                type="email"
                placeholder="m@exemplo.com"
                required
                {...register("email")}
              />
              {errors?.email && <InputError msg={errors?.email?.message} />}
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Senha</Label>

                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Esqueceu sua senha?
                </a>
              </div>

              <Input
                id="password"
                type="password"
                required
                {...register("password")}
              />
              {errors?.password && (
                <InputError msg={errors?.password?.message} />
              )}
            </div>
            <Button type="submit" className="w-full cursor-pointer">
              Entrar
            </Button>
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex-col">
        <Button variant="outline" className="w-full cursor-pointer">
          Entrar com Google
        </Button>

        <CardAction>
          <Button className="cursor-pointer" variant="link">
            <Link href="/signup">Não possui conta? Cadastre-se.</Link>
          </Button>
        </CardAction>
      </CardFooter>
    </Card>
  );
}
