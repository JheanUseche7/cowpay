"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { rutaLoginPersonal } from "./acceso-restaurante";
import { authCocina } from "./cocina";

export async function cerrarSesionCocina() {
  const cabeceras = await headers();
  const sesion = await authCocina.api.getSession({ headers: cabeceras });
  await authCocina.api.signOut({ headers: cabeceras });
  redirect(rutaLoginPersonal("cocina", sesion?.user.restauranteId));
}
