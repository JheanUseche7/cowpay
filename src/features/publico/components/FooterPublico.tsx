import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/PublicoLayout.module.css";

const grupos = [
  {
    titulo: "Producto",
    enlaces: [
      { href: "/como-funciona", texto: "Cómo funciona" },
      { href: "/restaurantes", texto: "Restaurantes" },
      { href: "/planes", texto: "Planes y precios" },
      { href: "/para-restaurantes", texto: "Para restaurantes" },
    ],
  },
  {
    titulo: "Empresa",
    enlaces: [
      { href: "/nosotros", texto: "Quiénes somos" },
      { href: "/contacto", texto: "Contacto" },
      { href: "/preguntas-frecuentes", texto: "Preguntas frecuentes" },
    ],
  },
  {
    titulo: "Legal",
    enlaces: [
      { href: "/legal/terminos", texto: "Términos y condiciones" },
      { href: "/legal/privacidad", texto: "Política de privacidad" },
      { href: "/legal/cookies", texto: "Política de cookies" },
    ],
  },
];

export function FooterPublico() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInterior}>
        <div className={styles.footerGrilla}>
          <div className={styles.footerMarca}>
            <Link href="/" className={styles.marca}>
              <Image
                src="/media/publico/logo.png"
                alt="CowPay, inicio"
                width={160}
                height={44}
                className={styles.logo}
              />
            </Link>
            <p>
              La forma más fácil de pedir, dividir la cuenta y pagar en un
              restaurante. Sin filas y sin esperar al mesero.
            </p>
            <Link
              href="/contacto"
              className={styles.iconoContacto}
              aria-label="Contacto CowPay"
            >
              <Mail size={17} aria-hidden="true" />
            </Link>
          </div>

          {grupos.map(({ titulo, enlaces }) => (
            <nav key={titulo} className={styles.footerGrupo} aria-label={titulo}>
              <h2>{titulo}</h2>
              <ul>
                {enlaces.map(({ href, texto }) => (
                  <li key={href}>
                    <Link href={href}>{texto}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className={styles.derechos}>© {new Date().getFullYear()} CowPay</p>
      </div>
    </footer>
  );
}
