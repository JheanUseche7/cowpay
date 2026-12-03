import Link from "next/link";
import { ChevronDown, LogOut, Wallet } from "lucide-react";
import { CajaNav } from "./CajaNav";
import { cerrarSesionCaja } from "../../../server/auth/caja-actions";
import styles from "../styles/CajaHeader.module.css";

type CajaHeaderProps = {
  nombreCajero: string;
  nombreRestaurante: string;
};

// Toma las primeras letras de las dos primeras palabras: "Julián Torres" -> "JT".
function sacarIniciales(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

export function CajaHeader({
  nombreCajero,
  nombreRestaurante,
}: CajaHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.restaurante}>
        <span className={styles.inicial} aria-hidden="true">
          {nombreRestaurante[0]?.toUpperCase()}
        </span>
        <div>
          <p className={styles.nombre}>{nombreRestaurante}</p>
          <p className={styles.area}>
            <Wallet size={12} aria-hidden="true" />
            Panel de caja
          </p>
        </div>
      </div>

      <CajaNav />

      <div className={styles.estado}>
        <span className={styles.conectado}>Conectado</span>
        <Link href="/caja/perfil" className={styles.usuario}>
          <span className={styles.iniciales}>
            {sacarIniciales(nombreCajero)}
          </span>
          {nombreCajero}
          <ChevronDown size={14} aria-hidden="true" />
        </Link>
        <form action={cerrarSesionCaja}>
          <button type="submit" className={styles.salir}>
            <LogOut size={16} aria-hidden="true" />
            Cerrar sesión
          </button>
        </form>
      </div>
    </header>
  );
}
