import type { ReactNode } from "react";
import { AdminHeader } from "./AdminHeader";
import { AdminTopbar } from "./AdminTopbar";
import styles from "../styles/AdminShell.module.css";


/* ---------- Estructura del panel: menú a la izquierda, barra y contenido a la derecha ---------- */

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.contenedor}>
      <AdminHeader />

      <div className={styles.derecha}>
        <AdminTopbar />
        <main className={styles.contenido} tabIndex={0}>{children}</main>
      </div>
    </div>
  );
}
