"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import styles from "../styles/PublicoLayout.module.css";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/restaurantes", texto: "Restaurantes" },
  { href: "/como-funciona", texto: "Cómo funciona" },
  { href: "/planes", texto: "Planes" },
  { href: "/para-restaurantes", texto: "Para restaurantes" },
  { href: "/nosotros", texto: "Quiénes somos" },
];

export function NavPublico() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const botonMenu = useRef<HTMLButtonElement>(null);
  const cerrarMenu = () => setAbierto(false);

  return (
    <header
      className={styles.header}
      onKeyDown={(evento) => {
        if (evento.key === "Escape" && abierto && botonMenu.current?.offsetWidth) {
          cerrarMenu();
          botonMenu.current.focus();
        }
      }}
    >
      <div className={styles.barra}>
        <Link href="/" className={styles.marca} onClick={cerrarMenu}>
          <Image
            src="/media/publico/logo.png"
            alt="CowPay, inicio"
            width={116}
            height={32}
            className={styles.logo}
          />
        </Link>

        <button
          ref={botonMenu}
          type="button"
          className={styles.botonMenu}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-publico"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>

        <div id="menu-publico" className={styles.menu} data-abierto={abierto}>
          <nav className={styles.nav} aria-label="Navegación pública">
            {enlaces.map(({ href, texto }) => (
              <Link
                key={href}
                href={href}
                aria-current={ruta === href ? "page" : undefined}
                onClick={cerrarMenu}
              >
                {texto}
              </Link>
            ))}
          </nav>

          <div className={styles.accesos}>
            <Link href="/login" onClick={cerrarMenu}>
              Iniciar sesión
            </Link>
            <Link href="/registro" className={styles.boton} onClick={cerrarMenu}>
              Crear cuenta gratis
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
