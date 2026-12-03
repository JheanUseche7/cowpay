import { AbrirCajaPage } from "../../../../features/caja/pages/AbrirCajaPage";
import { requerirSesionCaja } from "../../../../server/auth/caja";

export default async function Page() {
  const { user } = await requerirSesionCaja();

  return <AbrirCajaPage nombreCajero={user.name} />;
}
