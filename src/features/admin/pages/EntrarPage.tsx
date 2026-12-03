"use client";

import { createAuthClient } from "better-auth/react";
import { CircleAlert, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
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
  const [claveVisible, setClaveVisible] = useState(false);
  const esClave = tipo === "password";
  const Icono = esClave ? LockKeyhole : Mail;
  const IconoVisibilidad = claveVisible ? EyeOff : Eye;

  return (
    <div className={styles.campo}>
      <label htmlFor={id}>{etiqueta}</label>
      <div className={styles.entrada}>
        <Icono size={18} aria-hidden="true" className={styles.iconoCampo} />
        <input
          id={id}
          name={id}
          type={esClave && claveVisible ? "text" : tipo}
          placeholder={valorEjemplo}
          autoComplete={esClave ? "current-password" : "username"}
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        {esClave && (
          <button
            type="button"
            className={styles.visibilidad}
            aria-label={claveVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-controls={id}
            onClick={() => setClaveVisible((visible) => !visible)}
          >
            <IconoVisibilidad size={20} aria-hidden="true" />
          </button>
        )}
      </div>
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
          <Image
            src="/media/compartido/logo-cowpay-removebg.png"
            alt="CowPay"
            width={120}
            height={33}
            className={styles.logo}
          />
          <h1 className={styles.titulo}>Iniciar sesión</h1>
          <p className={styles.subtitulo}>
            Accede al panel de tu restaurante.
          </p>

          <form className={styles.formulario} method="post" onSubmit={iniciarSesion}>
            <CampoFormulario
              id="correo"
              etiqueta="Correo electrónico"
              tipo="email"
              valorEjemplo="admin@ejemplo.com"
            />
            <CampoFormulario
              id="clave"
              etiqueta="Contraseña"
              tipo="password"
              valorEjemplo="Escribe tu contraseña"
            />
            {mensaje && (
              <p className={styles.error} role="alert">
                <CircleAlert size={18} aria-hidden="true" />
                {mensaje}
              </p>
            )}
            <button type="submit" className={styles.boton} disabled={enviando}>
              {enviando ? "Iniciando sesión…" : "Iniciar sesión"}
            </button>
          </form>
          <Link href="/admin/recuperar" className={styles.enlace}>
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </section>
    </main>
  );
}
