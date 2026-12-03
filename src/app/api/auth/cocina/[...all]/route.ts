import { toNextJsHandler } from "better-auth/next-js";
import { authCocina } from "../../../../../server/auth/cocina";
import { atenderAccesoPersonal } from "../../../../../server/auth/personal";

const { GET, POST: iniciarAcceso } = toNextJsHandler(authCocina);
export { GET };
export const POST = atenderAccesoPersonal("cocina", iniciarAcceso);
