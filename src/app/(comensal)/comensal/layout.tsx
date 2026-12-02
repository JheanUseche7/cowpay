import type { ReactNode } from "react";
import { BusquedaComensal } from "../../../features/comensal/components/BusquedaComensal";
import { NavCuentaComensal } from "../../../features/comensal/components/NavCuentaComensal";
import styles from "../../../features/comensal/styles/InicioComensalPage.module.css";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.cuenta}>
      <BusquedaComensal>
        <NavCuentaComensal />
        {children}
      </BusquedaComensal>
    </div>
  );
}
