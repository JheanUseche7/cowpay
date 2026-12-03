import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "../db/prisma";

type ModeloPersonal = "Mesero" | "Cocina" | "Cajero";

function configurarAccesoPersonal(modelo: ModeloPersonal, area: string) {
  return betterAuth({
    basePath: `/api/auth/${area}`,
    advanced: { cookiePrefix: `cowpay-${area}` },
    // Conecta Better Auth con PostgreSQL por medio de Prisma.
    database: prismaAdapter(prisma, {
      provider: "postgresql",
      transaction: true,
    }),
    user: {
      modelName: modelo,
      additionalFields: {
        restauranteId: { type: "string", required: true },
      },
    },
    account: { modelName: `Credencial${modelo}` },
    session: { modelName: `Session${modelo}` },
    verification: { modelName: `Verificacion${modelo}` },
    emailAndPassword: { enabled: true, autoSignIn: false },
    disabledPaths: ["/sign-up/email", "/update-user"],
    plugins: [nextCookies()],
  });
}

export const accesosPersonal = {
  mesero: {
    auth: configurarAccesoPersonal("Mesero", "mesero"),
    buscarPorCorreo: (email: string) =>
      prisma.mesero.findUnique({ where: { email }, select: { id: true } }),
  },
  cocina: {
    auth: configurarAccesoPersonal("Cocina", "cocina"),
    buscarPorCorreo: (email: string) =>
      prisma.cocina.findUnique({ where: { email }, select: { id: true } }),
  },
  caja: {
    auth: configurarAccesoPersonal("Cajero", "caja"),
    buscarPorCorreo: (email: string) =>
      prisma.cajero.findUnique({ where: { email }, select: { id: true } }),
  },
};
