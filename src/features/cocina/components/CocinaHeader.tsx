import Link from "next/link";
import { ChevronDown, Flame, LogOut } from "lucide-react";
import { CocinaNav } from "./CocinaNav";
import { turnoEjemplo } from "../datosEjemplo";
import { cerrarSesionCocina } from "../../../server/auth/cocina-actions";
import styles from "../styles/CocinaHeader.module.css";

type CocinaHeaderProps = {
  nombreCocina: string;
  nombreRestaurante: string;
};

// Toma las primeras letras de las dos primeras palabras: "Camila Mora" -> "CM".
function sacarIniciales(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

export function CocinaHeader({
  nombreCocina,
  nombreRestaurante,
}: CocinaHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.restaurante}>
        <span className={styles.inicial} aria-hidden="true">
          {nombreRestaurante[0]?.toUpperCase()}
        </span>
        <div>
          <p className={styles.nombre}>{nombreRestaurante}</p>
          <p className={styles.area}>
            <Flame size={12} aria-hidden="true" />
            Panel de cocina
          </p>
        </div>
      </div>

      <CocinaNav />

      <div className={styles.estado}>
        <span className={styles.conectado}>Conectado</span>
        <div className={styles.hora}>
          <p>{turnoEjemplo.hora}</p>
          <p>{turnoEjemplo.nombre}</p>
        </div>
        <Link href="/cocina/perfil" className={styles.usuario}>
          <span className={styles.iniciales}>
            {sacarIniciales(nombreCocina)}
          </span>
          {nombreCocina}
          <ChevronDown size={14} aria-hidden="true" />
        </Link>
        <form action={cerrarSesionCocina}>
          <button type="submit" className={styles.salir}>
            <LogOut size={16} aria-hidden="true" />
            Cerrar sesión
          </button>
        </form>
      </div>
    </header>
  );
}
