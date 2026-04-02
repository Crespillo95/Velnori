"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginAdminAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";

function LoginButton() {
  const { pending } = useFormStatus();
  return <Button type="submit">{pending ? "Accediendo..." : "Entrar al panel"}</Button>;
}

export default function AdminLoginPage() {
  const [state, action] = useActionState(loginAdminAction, idleActionState);

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <Card className="w-full max-w-xl">
        <p className="text-xs uppercase tracking-[0.28em] text-black/45">Admin access</p>
        <h1 className="mt-4 font-display text-5xl">Panel Velnori-Web</h1>
        <p className="mt-4 text-sm leading-7 text-black/60">
          Acceso restringido al backoffice. Usa una cuenta del sistema principal con rol ADMIN. Puedes entrar con email o usuario y recuperar acceso desde el mismo flujo compartido.
        </p>
        <form action={action} className="mt-8 space-y-5">
          <Input name="emailOrUsername" placeholder="Email o usuario" required type="text" />
          <Input name="password" placeholder="Password" required type="password" />
          <p className="text-sm text-black/58">
            <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/recuperar-contrasena">
              Recuperar contrasena
            </Link>
          </p>
          {state.message ? <p className="text-sm text-red-600">{state.message}</p> : null}
          <LoginButton />
        </form>
      </Card>
    </main>
  );
}
