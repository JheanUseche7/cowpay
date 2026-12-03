"use client";

import { createAuthClient } from "better-auth/react";
import { CircleAlert, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import type { RestauranteDeAcceso } from "../../../server/auth/acceso-restaurante";
import styles from "../styles/EntrarPage.module.css";

// Cliente del navegador: envia las solicitudes de acceso al backend de Mesero.
const auth = createAuthClient({ basePath: "/api/auth/mesero" });

export function EntrarPage({ restaurante }: { restaurante: RestauranteDeAcceso | null }) {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mostrarClave, setMostrarClave] = useState(false);

  // Lee el formulario y pide al servidor que compruebe el correo y la clave.
  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!restaurante) return;

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("password") ?? "");

    setMensaje("");
    setEnviando(true);

    try {
      const { error } = await auth.signIn.email({ email, password }, {
        headers: { "x-cowpay-restaurante": restaurante.id },
      });

      if (error) {
        setMensaje(
          error.status === 401
            ? "Correo o contraseña incorrectos. Intenta de nuevo."
            : "No pudimos iniciar sesión. Intenta de nuevo.",
        );
        return;
      }

      window.location.assign("/mesero");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.imagen} aria-hidden="true" />
      <div className={styles.lado}>
        <section className={styles.contenedor} aria-labelledby="titulo-mesero">
          <header className={styles.encabezado}>
            <Image
              className={styles.logo}
              src="/media/compartido/logo-cowpay-removebg.png"
              alt="CowPay"
              width={200}
              height={100}
            />
            <h1 id="titulo-mesero">Acceso de mesero</h1>
            <p>{restaurante ? restaurante.nombre : "Pide a tu administrador el enlace de acceso de tu restaurante."}</p>
            <p>
              Inicia sesión con tu correo y contraseña para empezar el turno.
            </p>
          </header>

          <form
            className={styles.formulario}
            method="post"
            onSubmit={iniciarSesion}
          >
            <div className={styles.campo}>
              <label htmlFor="correo">Correo electrónico</label>
              <div className={styles.entrada}>
                <Mail className={styles.icono} size={18} aria-hidden="true" />
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="username"
                  placeholder="mesero@ejemplo.com"
                  required
                />
              </div>
            </div>
            <div className={styles.campo}>
              <label htmlFor="clave">Contraseña</label>
              <div className={styles.entrada}>
                <LockKeyhole
                  className={styles.icono}
                  size={18}
                  aria-hidden="true"
                />
                <input
                  id="clave"
                  name="password"
                  type={mostrarClave ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="•••••••••••"
                />
                <button
                  className={styles.verClave}
                  type="button"
                  aria-label={
                    mostrarClave ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  onClick={() => setMostrarClave(!mostrarClave)}
                >
                  {mostrarClave ? (
                    <EyeOff size={19} aria-hidden="true" />
                  ) : (
                    <Eye size={19} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div role="alert" className={styles.error}>
              {mensaje && (
                <>
                  <CircleAlert size={18} aria-hidden="true" />
                  {mensaje}
                </>
              )}
            </div>
            <button className={styles.boton} type="submit" disabled={enviando || !restaurante}>
              {enviando ? "Iniciando sesión…" : "Iniciar sesión"}
            </button>
            <span className={styles.soloLectores} role="status">
              {enviando ? "Iniciando sesión" : ""}
            </span>
          </form>

          <footer className={styles.ayuda}>
            <Link href="/mesero/recuperar">Solicitar cambio de contraseña</Link>
          </footer>
        </section>
      </div>
    </main>
  );
}
