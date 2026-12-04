"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  CreditCard,
  FileClock,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  ScrollText,
  UsersRound,
} from "lucide-react";
import styles from "../styles/SuperadminNav.module.css";

type SuperadminNavProps = {
  nombre: string;
  cerrarSesion: () => Promise<void>;
};

const enlaces = [
  { href: "/superadmin", label: "Tablero general", icon: LayoutDashboard },
  { href: "/superadmin/solicitudes", label: "Solicitudes", icon: FileClock },
  { href: "/superadmin/restaurantes", label: "Restaurantes", icon: Building2 },
  { href: "/superadmin/planes", label: "Planes", icon: BarChart3 },
  { href: "/superadmin/pagos", label: "Pagos", icon: CreditCard },
  { href: "/superadmin/resenas", label: "Reseñas", icon: MessageSquareText },
  { href: "/superadmin/equipo", label: "Equipo", icon: UsersRound },
  { href: "/superadmin/auditoria", label: "Auditoría", icon: ScrollText },
];

export function SuperadminNav({ nombre, cerrarSesion }: SuperadminNavProps) {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Navegación de Superadmin de CowPay">
      <div className={styles.links}>
        {enlaces.map(({ href, label, icon: Icon }) => {
          const activo =
            href === "/superadmin"
              ? pathname === href
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              className={`${styles.link} ${activo ? styles.active : ""}`}
              aria-current={activo ? "page" : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>

      <div className={styles.footer}>
        <div className={styles.user}>
          <Image
            src="/media/superadmin/carlitos.jpeg"
            alt=""
            width={34}
            height={34}
            className={styles.avatar}
          />
          <span className={styles.userText}>
            <strong>{nombre}</strong>
            <small>Superadmin</small>
          </span>
        </div>

        <form action={cerrarSesion}>
          <button type="submit" className={styles.logout}>
            <LogOut size={16} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </form>
      </div>
    </nav>
  );
}
