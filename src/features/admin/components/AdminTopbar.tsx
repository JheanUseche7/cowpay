import Image from "next/image";
import styles from "../styles/AdminTopbar.module.css";
import { Bell } from "lucide-react";

/* ---------- Barra superior: restaurante, notificaciones y usuario ---------- */

export function AdminTopbar() {
  return (
    <div className={styles.barra}>
      {/* Izquierda: restaurante */}
      <div className={styles.restaurante}>
        <Image
          src="/media/admin/arepique.jpeg"
          alt="Arepique"
          width={44}
          height={44}
          className={styles.foto}
        />
        <div>
          <p className={styles.nombre}>Arepique</p>
          <p className={styles.detalle}>Arepas & Picadas</p>
        </div>
      </div>

      {/* Derecha: campana y usuario */}
      <div className={styles.usuario}>
      <button type="button" className={styles.campana} aria-label="Notificaciones">
        <Bell size={20} aria-hidden="true" />
      </button>
      <Image
        src="/media/admin/carlos.jpeg"
        alt="Carlos Mendoza"
        width={36}
        height={36}
        quality={100}
        className={styles.foto}
      />
        <div>
          <p className={styles.nombre}>Carlos Mendoza</p>
          <p className={styles.detalle}>Administrador</p>
        </div>
      </div>
    </div>
  );
}