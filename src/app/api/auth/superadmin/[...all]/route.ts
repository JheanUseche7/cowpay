import { toNextJsHandler } from "better-auth/next-js";
import { authSuperAdmin } from "../../../../../server/auth/superadmin";

export const { GET, POST } = toNextJsHandler(authSuperAdmin);
// GET -> Inicio session <- Permite conocer eso.
