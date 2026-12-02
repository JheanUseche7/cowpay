import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { accesosPersonal } from "./personal";

export const authMesero = accesosPersonal.mesero.auth;

export const requerirSesionMesero = cache(async () => {
  const session = await authMesero.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/mesero/login");
  }

  return session;
});
