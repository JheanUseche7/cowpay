import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../db/prisma";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";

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
    expiresIn: 2 * 60 * 60, // 2 horas
    disableSessionRefresh: true,
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      after(async () => {
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
          console.error("Falta RESEND_API_KEY en el .env");
          return;
        }

        const respuesta = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "CowPay <onboarding@resend.dev>",
            to: user.email,
            subject: "Restablecer contraseña de CowPay",
            text: `Abra este enlace para elegir una contraseña nueva: ${url}`,
          }),
        });

        if (!respuesta.ok) {
          console.error("Resend no aceptó el correo:", respuesta.status);
        }
      });
    },
  },
  disabledPaths: ["/sign-up/email"],
  plugins: [nextCookies()],
});
