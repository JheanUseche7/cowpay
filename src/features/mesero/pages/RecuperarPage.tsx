import Image from "next/image";
import styles from "../styles/RecuperarPage.module.css";
import Link from "next/link";

export function RecuperarPage() {
  return (
    <main className={styles.page}>
      <form className={styles.contenedor} action="">
        <h1 className={styles.formularios}>Solicitud de Contraseña</h1>
        <p className={styles.formularios}>Por seguridad, un administrador debe autorizar y generar tu nueva contraseña de acceso.</p>
          <label className={styles.formularios}
          htmlFor="usuario/correo">Confirma tu Correo o Nombre de Usuario:</label>
          <input className={styles.formularios} id="usuario/correo" type="email" />
          <button className={styles.boton}
          type="submit">Enviar Solicitud</button>
          <Link className={styles.formularios}
          href={"/mesero/entrar"}>Volver al Login</Link>
      </form>
    </main>
  );
}
