"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authCaja } from "./caja";

export async function cerrarSesionCaja() {
  await authCaja.api.signOut({ headers: await headers() });
  redirect("/caja/login");
}
