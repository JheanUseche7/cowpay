import { EntrarPage } from "../../../../features/cocina/pages/EntrarPage";
import { obtenerRestauranteDeAcceso } from "../../../../server/auth/acceso-restaurante";

export default async function Page({ searchParams }: { searchParams: Promise<{ restaurante?: string | string[] }> }) {
  const { restaurante } = await searchParams;
  return <EntrarPage restaurante={await obtenerRestauranteDeAcceso(restaurante)} />;
}
