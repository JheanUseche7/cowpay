"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authAdmin } from "./admin";

export async function cerrarSesionAdmin() {
  await authAdmin.api.signOut({ headers: await headers() });
  redirect("/admin/login");
}
