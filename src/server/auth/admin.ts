import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { duracionSesionCowPay, vencimientoAlCrearSesion } from "./duracion-sesion";

export const authAdmin = betterAuth({
  basePath: "/api/auth/admin",
  advanced: { cookiePrefix: "cowpay-admin" },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  user: {
    modelName: "Admin",
    additionalFields: {
      restauranteId: { type: "string", required: true },
    },
  },
  account: { modelName: "CredencialAdmin" },
  verification: { modelName: "VerificacionAdmin" },
  session: { modelName: "SessionAdmin", ...duracionSesionCowPay },
  databaseHooks: { session: vencimientoAlCrearSesion },
  emailAndPassword: { enabled: true, autoSignIn: false },
  disabledPaths: ["/sign-up/email", "/update-user"],
  plugins: [nextCookies()],
});

export const requerirSesionAdmin = cache(async () => {
  const session = await authAdmin.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/admin/login");
  }

  return session;
});

export const obtenerIdentidadAdmin = cache(async () => {
  const session = await requerirSesionAdmin();
  const restaurante = await prisma.restaurante.findUnique({
    where: { id: session.user.restauranteId },
    select: { nombre: true },
  });

  if (!restaurante) {
    notFound();
  }

  return {
    nombreAdministrador: session.user.name,
    nombreRestaurante: restaurante.nombre,
  };
});
