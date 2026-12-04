import { CircleCheck, Flame, Mail } from "lucide-react";
import Link from "next/link";
import { enviarSolicitudPersonal } from "../../../server/auth/recuperacion-personal-actions";
import {
  BotonSolicitudClave,
  ErrorSolicitudClave,
} from "../../personal/ControlesSolicitudClave";
import styles from "../styles/RecuperarPage.module.css";

// Usa la acción de Oscar: guarda la solicitud y avisa al administrador del restaurante.
const enviarSolicitudCocina = enviarSolicitudPersonal.bind(null, "COCINA");

export function RecuperarPage({
  enviada,
  error,
}: {
  enviada: boolean;
  error?: string;
}) {
  return (
    <main className={styles.page}>
      <div className={styles.tarjeta}>
        <h1>
          Solicitar cambio de <span className={styles.acento}>contraseña</span>
        </h1>

        {enviada ? (
          <p className={styles.confirmacion} role="status">
            <CircleCheck size={20} aria-hidden="true" />
            Si tu correo corresponde a una cuenta activa, el administrador de tu
            restaurante recibirá la solicitud.
          </p>
        ) : (
          <>
            <p className={styles.subtitulo}>
              Tu administrador debe autorizar el cambio de contraseña.
            </p>

            <form className={styles.formulario} action={enviarSolicitudCocina}>
              <label htmlFor="correo-recuperacion">Correo electrónico</label>
              <div className={styles.entradaConIcono}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id="correo-recuperacion"
                  name="correo"
                  type="email"
                  autoComplete="username"
                  placeholder="cocina@arepique.com"
                  maxLength={254}
                  aria-invalid={error === "correo" || undefined}
                  aria-describedby={
                    error === "correo" ? "error-recuperacion" : undefined
                  }
                  required
                />
              </div>

              <ErrorSolicitudClave error={error} />
              <BotonSolicitudClave className={styles.boton} />
            </form>
          </>
        )}

        <Link href="/cocina/login" className={styles.volver}>
          Volver al inicio de sesión
        </Link>
      </div>
    </main>
  );
}
