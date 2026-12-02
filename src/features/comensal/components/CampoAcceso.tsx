"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import styles from "../styles/EntrarPage.module.css";

type CampoAccesoProps = ComponentPropsWithoutRef<"input"> & {
  id: string;
  etiqueta: string;
  icono?: ReactNode;
  puedeMostrarClave?: boolean;
};

export function CampoAcceso({ etiqueta, icono, puedeMostrarClave, type, ...input }: CampoAccesoProps) {
  const [claveVisible, setClaveVisible] = useState(false);

  return (
    <div className={styles.campo}>
      <label htmlFor={input.id}>{etiqueta}</label>
      <div className={styles.entradaConIcono}>
        {icono}
        <input {...input} type={claveVisible ? "text" : type} required />
        {puedeMostrarClave && (
          <button
            type="button"
            className={styles.verClave}
            aria-label={claveVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-controls={input.id}
            onClick={() => setClaveVisible(!claveVisible)}
          >
            {claveVisible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
