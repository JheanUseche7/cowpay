import { HistorialPage } from "../../../../features/comensal/pages/HistorialPage";
import { requerirSesionComensal } from "../../../../server/auth/comensal";

export default async function Page() {
  await requerirSesionComensal();
  return <HistorialPage />;
}
