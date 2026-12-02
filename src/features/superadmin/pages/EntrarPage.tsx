"use client";

import { createAuthClient } from "better-auth/react";
import { useState, type SubmitEvent } from "react";

import styles from "../styles/EntrarPage.module.css";
import Link from "next/link";

const auth = createAuthClient({ basePath: "/api/auth/superadmin" });

export function EntrarPage() {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function iniciarSession(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("email") ?? "").trim();
    const password = String(datos.get("password") ?? "");

    setMensaje("");
    setEnviando(true);

    try {
      const { error } = await auth.signIn.email({ email, password });
      if (error) {
        setMensaje("Correo o contraseña incorrectos. Intente de nuevo.");
        return;
      }
      window.location.assign("/superadmin");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }
  return (
    <main className={styles.page}>
      {/* <h1>Iniciar sesión</h1> */}
      {/* <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos el formulario de inicio de sesión del superadmin</p> */}
      <h1>Iniciar sesión como SuperAdmin</h1>
      <form onSubmit={iniciarSession}>
        <div>
          <label htmlFor="email">Correo electrónico</label>
          <br />
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label htmlFor="password">Contraseña</label>
          <br />
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </div>

        <button type="submit" disabled={enviando}>
          {enviando ? "Iniciando sesión..." : "Iniciar sesión"}
        </button>

        {mensaje && <p role="alert">{mensaje}</p>}
      </form>
      <Link href="/superadmin/recuperar">Olvidé mi contraseña</Link>
    </main>
  );
}
