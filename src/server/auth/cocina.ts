import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { accesosPersonal } from "./personal";

export const authCocina = accesosPersonal.cocina.auth;

export const requerirSesionCocina = cache(async () => {
  const session = await authCocina.api.getSession({ headers: await headers() });

  if (!session || !session.user.activo) {
    redirect("/cocina/login");
  }

  return session;
});

// Consulta el nombre del restaurante al que pertenece la cuenta de cocina.
export const consultarRestauranteCocina = cache(async (restauranteId: string) =>
  prisma.restaurante.findUnique({
    where: { id: restauranteId },
    select: { nombre: true },
  }),
);
