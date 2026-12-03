import { toNextJsHandler } from "better-auth/next-js";
import { authCocina } from "../../../../../server/auth/cocina";

export const { GET, POST } = toNextJsHandler(authCocina);
