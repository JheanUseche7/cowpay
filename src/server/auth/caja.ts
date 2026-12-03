import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { accesosPersonal } from "./personal";

export const authCaja = accesosPersonal.caja.auth;

export const requerirSesionCaja = cache(async () => {
  const session = await authCaja.api.getSession({ headers: await headers() });

  if (!session || !session.user.activo) {
    redirect("/caja/login");
  }

  return session;
});

// Consulta el nombre del restaurante al que pertenece la cuenta de caja.
export const consultarRestauranteCaja = cache(async (restauranteId: string) =>
  prisma.restaurante.findUnique({
    where: { id: restauranteId },
    select: { nombre: true },
  }),
);
