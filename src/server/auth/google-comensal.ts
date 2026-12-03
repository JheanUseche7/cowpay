const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

export const proveedorGoogleComensal = clientId && clientSecret
  ? { clientId, clientSecret, prompt: "select_account" as const, includeGrantedScopes: false }
  : undefined;
