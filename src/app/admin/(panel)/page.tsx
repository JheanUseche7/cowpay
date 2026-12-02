import { InicioAdminPage } from "../../../features/admin/pages/InicioAdminPage";
import { obtenerIdentidadAdmin } from "../../../server/auth/admin";

export default async function Page() {
  const identidad = await obtenerIdentidadAdmin();
  return <InicioAdminPage {...identidad} />;
}
