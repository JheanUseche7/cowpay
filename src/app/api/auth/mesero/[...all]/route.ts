import { toNextJsHandler } from "better-auth/next-js";
import { authMesero } from "../../../../../server/auth/mesero";

export const { GET, POST } = toNextJsHandler(authMesero);
