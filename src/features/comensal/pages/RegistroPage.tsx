import Link from "next/link";
import { GoogleIcon } from "../../../components/ui/GoogleIcon";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";
import registro from "../styles/RegistroPage.module.css";

export function RegistroPage() {
  return (
    <main className={`${styles.page} ${registro.pagina}`}>
      <PresentacionAcceso />
      <div className={registro.panel}>
        <section className={registro.acceso} aria-labelledby="titulo-registro">
          <div className={`${styles.contenido} ${registro.contenido}`}>
            <h1 id="titulo-registro">Crear tu cuenta</h1>
            <p>Podrás iniciar sesión con tu correo o tu nombre de usuario.</p>
            <FormularioAcceso
              boton="Crear cuenta"
              mensajePendiente="La creación de cuentas aún está pendiente de conexión."
              confirmarClave
            >
              <div className={registro.fila}>
                <CampoAcceso
                  id="nombre"
                  name="nombre"
                  etiqueta="Nombre completo"
                  type="text"
                  autoComplete="name"
                  placeholder="Ej. Oscar Rojas"
                />
                <CampoAcceso
                  id="usuario"
                  name="username"
                  etiqueta="Nombre de usuario"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Ej. rx3card"
                />
              </div>
              <CampoAcceso
                id="correo"
                name="email"
                etiqueta="Correo electrónico"
                type="email"
                autoComplete="email"
                placeholder="example@ejemplo.com"
              />
              <div className={registro.fila}>
                <div>
                  <CampoAcceso
                    id="clave"
                    name="password"
                    etiqueta="Contraseña"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={128}
                    placeholder="••••••••••••"
                    aria-describedby="requisito-clave"
                    puedeMostrarClave
                  />
                  <p className={registro.requisito} id="requisito-clave">
                    Mínimo 8 caracteres.
                  </p>
                </div>
                <CampoAcceso
                  id="confirmar-clave"
                  name="confirmarClave"
                  etiqueta="Confirmar contraseña"
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••••••"
                  puedeMostrarClave
                />
              </div>
              <div className={registro.terminos}>
                <input
                  type="checkbox"
                  id="terminos"
                  name="terminos"
                  aria-labelledby="texto-terminos"
                  required
                />
                <p id="texto-terminos">
                  <label htmlFor="terminos">Acepto los</label>{" "}
                  <Link href="/legal/terminos">términos de servicio</Link> y la{" "}
                  <Link href="/legal/privacidad">política de privacidad</Link>.
                </p>
              </div>
            </FormularioAcceso>
            <div className={`${styles.separador} ${registro.separador}`}>
              <span>o</span>
            </div>
            <button
              type="button"
              className={`${styles.botonGoogle} ${registro.botonGoogle}`}
              disabled
            >
              <GoogleIcon />
              Registrarme con Google
            </button>
            <p className={styles.crearCuenta}>
              ¿Ya tienes cuenta? <Link href="/login">Iniciar sesión</Link>
            </p>
            <footer className={styles.pieAcceso}>
              <Link href="/" className={styles.volver}>Volver al inicio</Link>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
