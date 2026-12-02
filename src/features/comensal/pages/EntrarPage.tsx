import { LockKeyhole, UserRound } from "lucide-react";
import Link from "next/link";
import { GoogleIcon } from "../../../components/ui/GoogleIcon";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";

export function EntrarPage() {
  return (
    <main className={styles.page}>
      <PresentacionAcceso />
      <section className={styles.acceso} aria-labelledby="titulo-login">
        <div className={styles.contenido}>
          <h1 id="titulo-login">
            <span className={styles.soloEscritorio}>¡Bienvenido de vuelta!</span>
            <span className={styles.soloMovil}>Iniciar sesión</span>
          </h1>
          <p className={styles.soloEscritorio}>Entra para ver tus favoritos, tu historial y tus reseñas.</p>
          <FormularioAcceso boton="Entrar" mensajePendiente="El inicio de sesión aún está pendiente de conexión.">
            <CampoAcceso
              id="identificador"
              name="identificador"
              etiqueta="Correo electrónico o nombre de usuario"
              type="text"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="Escribe tu correo o usuario"
              icono={<UserRound size={18} aria-hidden="true" />}
            />
            <CampoAcceso
              id="clave"
              name="password"
              etiqueta="Contraseña"
              type="password"
              autoComplete="current-password"
              enterKeyHint="go"
              placeholder="Escribe tu contraseña"
              icono={<LockKeyhole size={18} aria-hidden="true" />}
              puedeMostrarClave
            />
            <div className={styles.opciones}>
              <label className={styles.recordarme}>
                <input type="checkbox" name="recordarme" />
                <span>Recordarme</span>
              </label>
              <Link href="/recuperar">¿Olvidaste tu contraseña?</Link>
            </div>
          </FormularioAcceso>
          <div className={styles.separador}><span>o</span></div>
          <button type="button" className={styles.botonGoogle} disabled>
            <GoogleIcon />
            Continuar con Google
          </button>
          <p className={styles.crearCuenta}>
            ¿No tienes cuenta? <Link href="/registro">Crear cuenta gratis</Link>
          </p>
          <footer className={styles.pieAcceso}>
            <Link href="/" className={styles.volver}>Volver al inicio</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
