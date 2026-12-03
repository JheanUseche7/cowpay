import { ResenasPage } from "../../../../features/comensal/pages/ResenasPage";
import { requerirSesionComensal } from "../../../../server/auth/comensal";

export default async function Page() {
  await requerirSesionComensal();
  return <ResenasPage />;
}
