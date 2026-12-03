"use client";

import { createAuthClient } from "better-auth/react";
import {
  ArrowRight,
  Check,
  CircleAlert,
  Clock,
  Info,
  LockKeyhole,
  Mail,
  TriangleAlert,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import type { RestauranteDeAcceso } from "../../../server/auth/acceso-restaurante";
import styles from "../styles/EntrarPage.module.css";

// Cliente de Better Auth para las cuentas de cocina.
const auth = createAuthClient({ basePath: "/api/auth/cocina" });

export function EntrarPage({ restaurante }: { restaurante: RestauranteDeAcceso | null }) {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!restaurante) return;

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
      }, {
        headers: { "x-cowpay-restaurante": restaurante.id },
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
      <section className={styles.presentacion}>
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="Cowpay"
          width={953}
          height={262}
          loading="eager"
          className={styles.logo}
        />

        <div className={styles.mensaje}>
          <h1>Personal de cocina</h1>
          <p>
            Los pedidos entran aquí apenas el comensal los envía desde la mesa.
            Nada de papeles ni de gritar la comanda.
          </p>
          <ul className={styles.beneficios}>
            <li>
              <Clock size={16} aria-hidden="true" />
              Ves el tiempo que lleva cada pedido
            </li>
            <li>
              <TriangleAlert size={16} aria-hidden="true" />
              Las observaciones de la mesa llegan resaltadas
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              Marcas listo y el mesero recibe el aviso
            </li>
          </ul>
        </div>

        <p className={styles.pie}>CowPay</p>
      </section>

      <section className={styles.acceso}>
        <div className={styles.contenido}>
          <h2>Ingresar como cocina</h2>
          <p>{restaurante ? restaurante.nombre : "Pide a tu administrador el enlace de acceso de tu restaurante."}</p>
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
              <div className={styles.etiquetaConEnlace}>
                <label htmlFor="contrasena">Contraseña</label>
                <Link href="/cocina/recuperar" className={styles.recuperar}>
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <div className={styles.entradaConIcono}>
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="contrasena"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Escribe tu contraseña"
                  required
                />
              </div>
            </div>

            <label className={styles.recordar}>
              <input type="checkbox" name="mantenerSesion" defaultChecked />
              Mantener la sesión abierta en esta pantalla
            </label>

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
              disabled={enviando || !restaurante}
            >
              <ArrowRight size={18} aria-hidden="true" />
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
