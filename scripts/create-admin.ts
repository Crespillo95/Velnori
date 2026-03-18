import "dotenv/config";

import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { normalizeEmail } from "@/lib/auth/public-auth";
import { passwordSchema } from "@/lib/auth/schemas";

type ParsedArgs = {
  email: string;
  name: string;
  password: string;
};

function printHelp() {
  console.log(`
Uso:
  npm run admin:create -- --name "Nombre Apellido" --email "admin@dominio.com" --password "Secret123"

Opciones:
  --name       Nombre visible del administrador
  --email      Email del administrador
  --password   Contrasena inicial
  --help       Muestra esta ayuda
`);
}

function parseArgs(argv: string[]): ParsedArgs {
  const raw = new Map<string, string>();

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (!token.startsWith("--")) {
      continue;
    }

    const key = token.slice(2);
    const value = argv[index + 1];

    if (!value || value.startsWith("--")) {
      throw new Error(`Falta un valor para --${key}. Usa --help para ver el formato.`);
    }

    raw.set(key, value);
    index += 1;
  }

  const name = raw.get("name")?.trim();
  const email = raw.get("email")?.trim();
  const password = raw.get("password")?.trim();

  if (!name || !email || !password) {
    throw new Error("Debes indicar --name, --email y --password.");
  }

  const passwordCheck = passwordSchema.safeParse(password);

  if (!passwordCheck.success) {
    throw new Error(passwordCheck.error.issues[0]?.message ?? "Contrasena no valida.");
  }

  return {
    email: normalizeEmail(email),
    name,
    password
  };
}

async function main() {
  if (process.argv.includes("--help")) {
    printHelp();
    return;
  }

  if (!process.env.DATABASE_URL?.trim()) {
    throw new Error("DATABASE_URL no esta configurada.");
  }

  const args = parseArgs(process.argv.slice(2));
  const passwordHash = await bcrypt.hash(args.password, 12);

  const admin = await prisma.user.upsert({
    where: { email: args.email },
    update: {
      email: args.email,
      name: args.name,
      passwordHash,
      passwordUpdatedAt: new Date(),
      role: UserRole.ADMIN
    },
    create: {
      email: args.email,
      name: args.name,
      passwordHash,
      passwordUpdatedAt: new Date(),
      role: UserRole.ADMIN
    }
  });

  console.log(
    JSON.stringify(
      {
        email: admin.email,
        id: admin.id,
        name: admin.name,
        role: admin.role,
        status: "active"
      },
      null,
      2
    )
  );
}

main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "No se pudo crear el admin.";
    console.error(message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
