import type { ReactNode } from "react";
import { CajaHeader } from "../../../features/caja/components/CajaHeader";
import styles from "../../../features/caja/styles/CajaPanel.module.css";
import {
  consultarRestauranteCaja,
  requerirSesionCaja,
} from "../../../server/auth/caja";

type LayoutProps = { children: ReactNode };

export default async function Layout({ children }: LayoutProps) {
  // Sin sesión de caja, requerirSesionCaja redirige a /caja/login.
  const { user } = await requerirSesionCaja();
  const restaurante = await consultarRestauranteCaja(user.restauranteId);

  return (
    <div className={styles.panel}>
      <CajaHeader
        nombreCajero={user.name}
        nombreRestaurante={restaurante?.nombre ?? "Restaurante"}
      />
      {children}
    </div>
  );
}
