"use client";

import { createAuthClient } from "better-auth/react";
import {
  CircleAlert,
  Eye,
  EyeOff,
  Flame,
  Info,
  LockKeyhole,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { PresentacionCocina } from "../components/PresentacionCocina";
import styles from "../styles/EntrarPage.module.css";

// Cliente de Better Auth para las cuentas de cocina.
const auth = createAuthClient({ basePath: "/api/auth/cocina" });

export function EntrarPage() {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [verContrasena, setVerContrasena] = useState(false);

  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("password") ?? "");
    const rememberMe = datos.get("mantenerSesion") === "on";

    setMensaje("");
    setEnviando(true);

    try {
      const { error } = await auth.signIn.email({
        email,
        password,
        rememberMe,
      });

      if (error) {
        if (error.status === 401) {
          setMensaje("Correo o contraseña incorrectos. Intenta de nuevo.");
        } else if (error.status === 429) {
          // Better Auth limita los intentos seguidos para frenar ataques.
          setMensaje("Demasiados intentos seguidos. Espera un momento.");
        } else {
          setMensaje("No pudimos iniciar sesión. Intenta de nuevo.");
        }
        return;
      }

      window.location.assign("/cocina");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.page}>
      <PresentacionCocina />

      <section className={styles.acceso}>
        <div className={styles.contenido}>
          <p className={styles.etiqueta}>
            <Flame size={14} aria-hidden="true" />
            Panel de cocina
          </p>
          <h2>
            Ingresar como{" "}
            <span className={styles.acentoFormulario}>cocina</span>
          </h2>
          <p className={styles.subtitulo}>
            Usa el correo y la contraseña que te dio el administrador del
            restaurante.
          </p>

          <form
            className={styles.formulario}
            method="post"
            onSubmit={iniciarSesion}
          >
            <div className={styles.campo}>
              <label htmlFor="correo">Correo electrónico</label>
              <div className={styles.entradaConIcono}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="username"
                  placeholder="cocina@arepique.com"
                  required
                />
              </div>
            </div>

            <div className={styles.campo}>
              <label htmlFor="contrasena">Contraseña</label>
              <div className={styles.entradaConIcono}>
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="contrasena"
                  name="password"
                  type={verContrasena ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Escribe tu contraseña"
                  required
                />
                {/* Muestra u oculta lo que se escribió en la contraseña */}
                <button
                  type="button"
                  className={styles.botonOjo}
                  onClick={() => setVerContrasena(!verContrasena)}
                  aria-label={
                    verContrasena ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  aria-pressed={verContrasena}
                >
                  {verContrasena ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className={styles.opciones}>
              <label className={styles.recordar}>
                <input type="checkbox" name="mantenerSesion" defaultChecked />
                Recordarme
              </label>
              <Link href="/cocina/recuperar" className={styles.recuperar}>
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <div role="alert" className={styles.error}>
              {mensaje && (
                <>
                  <CircleAlert size={18} aria-hidden="true" />
                  {mensaje}
                </>
              )}
            </div>

            <button
              type="submit"
              className={styles.botonEntrar}
              disabled={enviando}
            >
              {enviando ? "Iniciando sesión…" : "Iniciar sesión"}
            </button>
          </form>

          <p className={styles.aviso}>
            <Info size={16} aria-hidden="true" />
            Si olvidaste tu clave, pídele el cambio al administrador del
            restaurante. Por seguridad, cocina no puede restablecerla sola.
          </p>
        </div>
      </section>
    </main>
  );
}