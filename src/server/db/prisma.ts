import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./../../generated/prisma/client";

// Prepara el cliente que permite al servidor consultar PostgreSQL.
function crearClientePrisma() {
  // Lee la direccion desde el entorno; el valor secreto va en .env, nunca escrito en el codigo.
  const direccion = process.env.DATABASE_URL;

  if (!direccion) {
    throw new Error("Falta DATABASE_URL en el archivo .env");
  }

  // Adapta la conexion PostgreSQL para que Prisma pueda usarla.
  const adapter = new PrismaPg({ connectionString: direccion });
  return new PrismaClient({ adapter });
}

// En desarrollo conserva el cliente entre recargas para no abrir muchas conexiones a la base.
const globalParaPrisma = globalThis as {
  prisma?: ReturnType<typeof crearClientePrisma>;
};

export const prisma = (globalParaPrisma.prisma ??= crearClientePrisma());

if (process.env.NODE_ENV !== "production") {
  globalParaPrisma.prisma = prisma;
}
