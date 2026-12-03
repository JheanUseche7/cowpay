import { InicioComensalPage } from "../../../features/comensal/pages/InicioComensalPage";
import { requerirSesionComensal } from "../../../server/auth/comensal";

export default async function Page() {
  const { user } = await requerirSesionComensal();
  return <InicioComensalPage nombre={user.name} />;
}
