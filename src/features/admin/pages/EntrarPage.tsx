"use client";

import { createAuthClient } from "better-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import styles from "../styles/EntrarPage.module.css";

const auth = createAuthClient({ basePath: "/api/auth/admin" });

/* ---------- Campo reutilizable: etiqueta + input ---------- */

type CampoFormularioProps = {
  id: string;
  etiqueta: string;
  tipo: "email" | "password";
  valorEjemplo: string;
};

function CampoFormulario({ id, etiqueta, tipo, valorEjemplo }: CampoFormularioProps) {
  return (
    <div className={styles.campo}>
      <label htmlFor={id}>{etiqueta}</label>
      <input
        id={id}
        name={id}
        type={tipo}
        placeholder={valorEjemplo}
        autoComplete={tipo === "email" ? "username" : "current-password"}
        required
      />
    </div>
  );
}


/* ---------- Pantalla: login de administrador (/admin/login) ---------- */

export function EntrarPage() {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("clave") ?? "");

    setMensaje("");
    setEnviando(true);

    try {
      const { error } = await auth.signIn.email({ email, password });

      if (error) {
        setMensaje(
          error.status === 401
            ? "Correo o contraseña incorrectos. Intenta de nuevo."
            : "No pudimos iniciar sesión. Intenta de nuevo.",
        );
        return;
      }

      window.location.assign("/admin");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.pagina}>
      {/* Columna izquierda: imagen decorativa */}
      <section className={styles.imagen} aria-hidden="true" />

      {/* Columna derecha: tarjeta de inicio de sesión */}
      <section className={styles.lado}>
        <div className={styles.tarjeta}>
          {/* Cabecera */}
          <Image
            src="/media/compartido/logo-cowpay-removebg.png"
            alt="CowPay"
            width={120}
            height={33}
            className={styles.logo}
          />
          <h1 className={styles.titulo}>Iniciar Sesión</h1>
          <p className={styles.subtitulo}>
            Accede al sistema de administración general
          </p>

          <form className={styles.formulario} method="post" onSubmit={iniciarSesion}>
            <CampoFormulario
              id="correo"
              etiqueta="Correo Electrónico"
              tipo="email"
              valorEjemplo="admin@cowpay.com"
            />
            <CampoFormulario
              id="clave"
              etiqueta="Contraseña"
              tipo="password"
              valorEjemplo="********"
            />
            <button type="submit" className={styles.boton} disabled={enviando}>
              {enviando ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
            {mensaje && <p className={styles.error} role="alert">{mensaje}</p>}
          </form>
          <Link href="/admin/recuperar" className={styles.enlace}>
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </section>
    </main>
  );
}
