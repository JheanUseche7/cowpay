import { toNextJsHandler } from "better-auth/next-js";
import { authMesero } from "../../../../../server/auth/mesero";
import { atenderAccesoPersonal } from "../../../../../server/auth/personal";

const { GET, POST: iniciarAcceso } = toNextJsHandler(authMesero);
export { GET };
export const POST = atenderAccesoPersonal("mesero", iniciarAcceso);
