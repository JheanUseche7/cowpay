import { EntrarPage } from "../../../features/comensal/pages/EntrarPage";
import { proveedorGoogleComensal } from "../../../server/auth/google-comensal";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string | string[] }> }) {
  const { error } = await searchParams;
  return <EntrarPage googleHabilitado={Boolean(proveedorGoogleComensal)} errorGoogle={typeof error === "string" ? error : undefined} />;
}
