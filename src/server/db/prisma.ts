import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./../../generated/prisma/client";

function crearClientePrisma() {
  const direcion = process.env.DATABASE_URL;

  if (!direcion) {
    throw new Error("Falta DATABASE_URL en el archivo .env");
  }

  const adapter = new PrismaPg({ connectionString: direcion });
  return new PrismaClient({ adapter });
}

const globalParaPrisma = globalThis as {
  prisma?: ReturnType<typeof crearClientePrisma>;
};

export const prisma = (globalParaPrisma.prisma ??= crearClientePrisma());

if (process.env.NODE_ENV !== "production") {
  globalParaPrisma.prisma = prisma;
}
