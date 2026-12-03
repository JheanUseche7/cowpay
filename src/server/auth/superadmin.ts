import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../db/prisma";
import { nextCookies } from "better-auth/next-js";
import { enviarCorreoRestablecimiento } from "./correo-restablecimiento";
import { duracionSesionCowPay, vencimientoAlCrearSesion } from "./duracion-sesion";

export const authSuperAdmin = betterAuth({
  basePath: "/api/auth/superadmin",
  advanced: { cookiePrefix: "cowpay-superadmin" },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  user: { modelName: "SuperAdmin" },
  account: { modelName: "CredencialSuperAdmin" },
  verification: { modelName: "VerificacionSuperAdmin" },
  session: {
    modelName: "SessionSuperAdmin",
    ...duracionSesionCowPay,
  },
  databaseHooks: { session: vencimientoAlCrearSesion },
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: enviarCorreoRestablecimiento,
  },
  disabledPaths: ["/sign-up/email"],
  plugins: [nextCookies()],
});
