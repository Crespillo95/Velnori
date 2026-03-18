import "dotenv/config";

import { prisma } from "@/lib/prisma";

async function main() {
  if (!process.env.DATABASE_URL?.trim()) {
    throw new Error("DATABASE_URL no esta configurada.");
  }

  const deletedAdminUsers = await prisma.adminUser.deleteMany();
  const deletedRoles = await prisma.role.deleteMany();

  console.log(
    JSON.stringify(
      {
        deletedAdminUsers: deletedAdminUsers.count,
        deletedRoles: deletedRoles.count
      },
      null,
      2
    )
  );
}

main()
  .catch((error: unknown) => {
    const message =
      error instanceof Error ? error.message : "No se pudieron limpiar las cuentas legacy.";
    console.error(message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
