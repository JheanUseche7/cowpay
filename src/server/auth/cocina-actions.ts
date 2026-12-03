"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authCocina } from "./cocina";

export async function cerrarSesionCocina() {
  await authCocina.api.signOut({ headers: await headers() });
  redirect("/cocina/login");
}
