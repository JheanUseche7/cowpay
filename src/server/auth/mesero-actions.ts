"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { rutaLoginPersonal } from "./acceso-restaurante";
import { authMesero } from "./mesero";

export async function cerrarSesionMesero() {
  const cabeceras = await headers();
  const sesion = await authMesero.api.getSession({ headers: cabeceras });
  await authMesero.api.signOut({ headers: cabeceras });
  redirect(rutaLoginPersonal("mesero", sesion?.user.restauranteId));
}
