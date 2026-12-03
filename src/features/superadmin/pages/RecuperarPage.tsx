"use client";

import { createAuthClient } from "better-auth/react";
import { useState, type SubmitEvent } from "react";
import styles from "../styles/RecuperarPage.module.css";

const auth = createAuthClient({ basePath: "/api/auth/superadmin" });

export function RecuperarPage() {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function pedirEnlace(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("email") ?? "").trim();

    setMensaje("");
    setEnviando(true);

    try {
      const { error } = await auth.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/superadmin/restablecer`,
      });

      setMensaje(
        error
          ? "No pudimos procesar la solicitud. Intenta de nuevo."
          : "Si hay una cuenta con ese correo, recibirás un enlace.",
      );
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.page}>
      <h1>Recuperar contraseña</h1>

      <form onSubmit={pedirEnlace}>
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <button type="submit" disabled={enviando}>
          {enviando ? "Enviando..." : "Enviar enlace"}
        </button>
        <p role="status">{mensaje}</p>
      </form>
    </main>
  );
}
