"use client";

import { createAuthClient } from "better-auth/react";
import { useState, type SubmitEvent } from "react";

const auth = createAuthClient({ basePath: "/api/auth/superadmin" });

export function RestablecerPage({ token }: { token: string }) {
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);

  async function guardarContrasena(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const newPassword = String(datos.get("password") ?? "");

    setMensaje("");
    setGuardando(true);

    try {
      const { error } = await auth.resetPassword({ token, newPassword });

      if (error) {
        setMensaje(
          "No pudimos guardar la contraseña. Revisa el enlace o pide otro.",
        );
        return;
      }

      window.location.replace("/superadmin/login");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <main>
      <h1>Elige una contraseña nueva</h1>

      <form onSubmit={guardarContrasena}>
        <label htmlFor="password">Contraseña nueva</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
        <button type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Guardar contraseña"}
        </button>
        <p role="status">{mensaje}</p>
      </form>
    </main>
  );
}
