"use client";

import { useFormStatus } from "react-dom";
import styles from "./ControlesSolicitudClave.module.css";

export function ErrorSolicitudClave({ error }: { error?: string }) {
  if (error === "correo") {
    return <p className={styles.error} id="error-recuperacion" role="alert">Escribe un correo electrónico válido.</p>;
  }
  if (error === "envio") {
    return <p className={styles.error} role="alert">No pudimos enviar la solicitud. Inténtalo de nuevo.</p>;
  }
  return null;
}

export function BotonSolicitudClave({ className }: { className: string }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={`${className} ${styles.boton}`} disabled={pending}>
      {pending ? "Enviando solicitud…" : "Enviar solicitud"}
    </button>
  );
}
