import type { ReactNode } from "react";
import { CocinaHeader } from "../../../features/cocina/components/CocinaHeader";
import styles from "../../../features/cocina/styles/CocinaPanel.module.css";
import {
  consultarRestauranteCocina,
  requerirSesionCocina,
} from "../../../server/auth/cocina";

type LayoutProps = { children: ReactNode };

export default async function Layout({ children }: LayoutProps) {
  // Sin sesión de cocina, requerirSesionCocina redirige a /cocina/login.
  const { user } = await requerirSesionCocina();
  const restaurante = await consultarRestauranteCocina(user.restauranteId);

  return (
    <div className={styles.panel}>
      <CocinaHeader
        nombreCocina={user.name}
        nombreRestaurante={restaurante?.nombre ?? "Restaurante"}
      />
      {children}
    </div>
  );
}
