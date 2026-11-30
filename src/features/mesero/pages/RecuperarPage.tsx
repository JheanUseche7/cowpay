import Image from "next/image";
import styles from "../styles/RecuperarPage.module.css";
import Link from "next/link";
import { Mail } from "lucide-react";

export function RecuperarPage() {
  return (
    <main className={styles.page}>
      <form className={styles.contenedor} action="">
        <h1 className={styles.formularios}>Solicitud de Contraseña</h1>
        <p className={styles.formularios}>Por seguridad, un administrador debe autorizar y generar tu nueva contraseña de acceso.</p>
          <label className={styles.formularios}
          htmlFor="usuario/correo">Confirma tu Correo o Nombre de Usuario:</label>
          <div className={styles.contenedorFormulario}>
            <Mail className={styles.icono} size={18}></Mail>
            <input className={styles.formularios} id="usuario/correo" type="email" />
          </div>
          <button className={styles.boton}
          type="submit">Enviar Solicitud</button>
          <Link className={styles.formularios}
          href={"/mesero/login"}>Volver al Login</Link>
      </form>
    </main>
  );
}
