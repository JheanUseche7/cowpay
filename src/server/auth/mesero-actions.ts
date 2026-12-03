"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { rutaLoginPersonal } from "./acceso-restaurante";
import { authMesero } from "./mesero";

// Accion de servidor: termina la sesion actual y despues devuelve al mesero a la pantalla de acceso.
export async function cerrarSesionMesero() {
  const cabeceras = await headers();
  const sesion = await authMesero.api.getSession({ headers: cabeceras });
  await authMesero.api.signOut({ headers: cabeceras });
  redirect(rutaLoginPersonal("mesero", sesion?.user.restauranteId));
}
