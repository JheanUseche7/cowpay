"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authMesero } from "./mesero";

export async function cerrarSesionMesero() {
  await authMesero.api.signOut({ headers: await headers() });
  redirect("/mesero/login");
}
