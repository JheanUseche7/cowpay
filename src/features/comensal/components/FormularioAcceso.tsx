"use client";

import { useState, type ReactNode, type SubmitEvent } from "react";
import styles from "../styles/EntrarPage.module.css";

type FormularioAccesoProps = {
  children: ReactNode;
  boton: string;
  mensajePendiente: string;
  confirmarClave?: boolean;
};

export function FormularioAcceso({
  children,
  boton,
  mensajePendiente,
  confirmarClave,
}: FormularioAccesoProps) {
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState(false);

  function revisarFormulario(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);

    if (confirmarClave && datos.get("password") !== datos.get("confirmarClave")) {
      setError(true);
      setMensaje("Las contraseñas no coinciden.");
      evento.currentTarget.querySelector<HTMLInputElement>('[name="confirmarClave"]')?.focus();
      return;
    }

    setError(false);
    setMensaje(mensajePendiente);
  }

  return (
    <form className={styles.formulario} method="post" onSubmit={revisarFormulario}>
      {children}
      <button type="submit" className={styles.botonEntrar}>{boton}</button>
      <p className={error ? styles.error : styles.aviso} role="status">{mensaje}</p>
    </form>
  );
}
