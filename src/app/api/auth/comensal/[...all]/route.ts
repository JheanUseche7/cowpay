import { toNextJsHandler } from "better-auth/next-js";
import { authComensal } from "../../../../../server/auth/comensal";

export const { GET, POST } = toNextJsHandler(authComensal);
