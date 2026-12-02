import { LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";
import recuperar from "../styles/RecuperarPage.module.css";
import restablecer from "../styles/RestablecerPage.module.css";

export function RestablecerPage() {
  return (
    <main className={recuperar.page}>
      <div className={recuperar.cabeceraMovil}>
        <PresentacionAcceso />
      </div>
      <section className={recuperar.tarjeta} aria-labelledby="titulo-restablecer">
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="CowPay"
          width={953}
          height={262}
          className={recuperar.logo}
        />
        <div className={styles.contenido}>
          <h1 id="titulo-restablecer">Elige una nueva contraseña</h1>
          <p>Usa al menos 8 caracteres.</p>
          <FormularioAcceso
            boton="Guardar contraseña"
            mensajePendiente="El cambio de contraseña aún está pendiente de conexión."
            confirmarClave
          >
            <CampoAcceso
              id="clave"
              name="password"
              etiqueta="Nueva contraseña"
              type="password"
              autoComplete="new-password"
              minLength={8}
              maxLength={128}
              icono={<LockKeyhole size={18} aria-hidden="true" />}
            />
            <CampoAcceso
              id="confirmar-clave"
              name="confirmarClave"
              etiqueta="Confirmar contraseña"
              type="password"
              autoComplete="new-password"
              icono={<LockKeyhole size={18} aria-hidden="true" />}
            />
          </FormularioAcceso>
          <p className={restablecer.enlace}><Link href="/recuperar">Solicitar otro enlace</Link></p>
          <footer className={styles.pieAcceso}>
            <Link href="/login" className={styles.volver}>Volver al inicio de sesión</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
