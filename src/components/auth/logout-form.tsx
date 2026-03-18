"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

function LogoutSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="primary">
      {pending ? "Cerrando sesion..." : "Cerrar sesion"}
    </Button>
  );
}

export function LogoutForm({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action}>
      <LogoutSubmitButton />
    </form>
  );
}
