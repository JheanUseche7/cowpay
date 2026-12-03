import { toNextJsHandler } from "better-auth/next-js";
import { authCaja } from "../../../../../server/auth/caja";

export const { GET, POST } = toNextJsHandler(authCaja);
