"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { rutaLoginPersonal } from "./acceso-restaurante";
import { authCaja } from "./caja";

export async function cerrarSesionCaja() {
  const cabeceras = await headers();
  const sesion = await authCaja.api.getSession({ headers: cabeceras });
  await authCaja.api.signOut({ headers: cabeceras });
  redirect(rutaLoginPersonal("caja", sesion?.user.restauranteId));
}
