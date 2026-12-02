import type { ReactNode } from "react";
import { MeseroHeader } from "../../../features/mesero/components/MeseroHeader";
import styles from "../../../features/mesero/styles/MeseroLayout.module.css";
import { requerirSesionMesero } from "../../../server/auth/mesero";

type MeseroLayoutProps = {
  children: ReactNode;
};

export default async function MeseroLayout({ children }: MeseroLayoutProps) {
  await requerirSesionMesero();

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <MeseroHeader />
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
