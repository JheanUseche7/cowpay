import { FavoritosPage } from "../../../../features/comensal/pages/FavoritosPage";
import { requerirSesionComensal } from "../../../../server/auth/comensal";

export default async function Page() {
  await requerirSesionComensal();
  return <FavoritosPage />;
}
