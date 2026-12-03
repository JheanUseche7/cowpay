import { toNextJsHandler } from "better-auth/next-js";
import { authCaja } from "../../../../../server/auth/caja";
import { atenderAccesoPersonal } from "../../../../../server/auth/personal";

const { GET, POST: iniciarAcceso } = toNextJsHandler(authCaja);
export { GET };
export const POST = atenderAccesoPersonal("caja", iniciarAcceso);
