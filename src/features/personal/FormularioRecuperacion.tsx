import Link from "next/link";
import { Mail } from "lucide-react";
import { enviarSolicitudPersonal } from "../../server/auth/recuperacion-personal-actions";
import { cargosPersonal, type CargoPersonal } from "./cargos";
import styles from "../mesero/styles/RecuperarPage.module.css";

export function FormularioRecuperacion({ cargo, enviada }: { cargo: CargoPersonal; enviada: boolean }) {
  return (
    <main className={styles.page}>
      <form className={styles.contenedor} action={enviarSolicitudPersonal.bind(null, cargo)}>
        <h1 className={styles.formularios}>Solicitar cambio de contraseña</h1>
        {enviada ? (
          <p className={styles.formularios} role="status">Si tu correo corresponde a una cuenta activa, el administrador de tu restaurante recibirá la solicitud.</p>
        ) : (
          <>
            <p className={styles.formularios}>El administrador de tu restaurante revisará la solicitud de {cargosPersonal[cargo].nombre.toLowerCase()}.</p>
            <label className={styles.formularios} htmlFor="correo-recuperacion">Correo electrónico</label>
            <div className={styles.contenedorFormulario}>
              <Mail className={styles.icono} size={18} aria-hidden="true" />
              <input className={styles.formularios} id="correo-recuperacion" name="correo" type="email" autoComplete="username"
                placeholder="nombre@ejemplo.com" maxLength={254} required />
            </div>
            <button className={styles.boton} type="submit">Enviar solicitud</button>
          </>
        )}
        <Link className={styles.formularios} href={`${cargosPersonal[cargo].ruta}/login`}>Volver al inicio de sesión</Link>
      </form>
    </main>
  );
}
