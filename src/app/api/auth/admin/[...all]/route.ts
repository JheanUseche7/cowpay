import { toNextJsHandler } from "better-auth/next-js";
import { authAdmin } from "../../../../../server/auth/admin";

export const { GET, POST } = toNextJsHandler(authAdmin);
