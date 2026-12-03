import { toNextJsHandler } from "better-auth/next-js";
import { authMesero } from "../../../../../server/auth/mesero";
import { atenderAccesoPersonal } from "../../../../../server/auth/personal";

// Esta ruta recibe las llamadas de Better Auth bajo /api/auth/mesero y las pasa al servidor de autenticacion.
const { GET, POST: iniciarAcceso } = toNextJsHandler(authMesero);
export { GET };
export const POST = atenderAccesoPersonal("mesero", iniciarAcceso);
