"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../styles/CajaNav.module.css";

const enlaces = [
  { href: "/caja/abrir", texto: "Abrir caja" },
  { href: "/caja/cuentas", texto: "Cuentas" },
  { href: "/caja/historial", texto: "Historial" },
  { href: "/caja/turno", texto: "Turno" },
];

export function CajaNav() {
  const rutaActual = usePathname();

  return (
    <nav className={styles.nav} aria-label="Navegación de caja">
      {enlaces.map((enlace) => {
        const activo = rutaActual === enlace.href;
        return (
          <Link
            key={enlace.href}
            href={enlace.href}
            className={activo ? styles.activo : styles.enlace}
            aria-current={activo ? "page" : undefined}
          >
            {enlace.texto}
          </Link>
        );
      })}
    </nav>
  );
}
