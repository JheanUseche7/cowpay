import { createAuthClient } from "better-auth/react";
import { usernameClient } from "better-auth/client/plugins";

export const authComensalClient = createAuthClient({
  basePath: "/api/auth/comensal",
  plugins: [usernameClient({ displayUsername: false })],
});
