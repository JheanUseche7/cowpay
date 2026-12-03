"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authMesero } from "./mesero";

// Accion de servidor: termina la sesion actual y despues devuelve al mesero a la pantalla de acceso.
export async function cerrarSesionMesero() {
  await authMesero.api.signOut({ headers: await headers() });
  redirect("/mesero/login");
}
