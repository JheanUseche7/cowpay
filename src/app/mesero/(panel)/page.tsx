import { MeseroInicioPage } from "../../../features/mesero/pages/MeseroInicioPage";
import { requerirSesionMesero } from "../../../server/auth/mesero";

export default async function Page() {
  await requerirSesionMesero();
  return <MeseroInicioPage />;
}
