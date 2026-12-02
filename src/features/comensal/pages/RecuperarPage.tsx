import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";
import recuperar from "../styles/RecuperarPage.module.css";

export function RecuperarPage() {
  return (
    <main className={recuperar.page}>
      <div className={recuperar.cabeceraMovil}>
        <PresentacionAcceso />
      </div>
      <section className={`${recuperar.tarjeta} ${recuperar.solicitud}`} aria-labelledby="titulo-recuperar">
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="CowPay"
          width={953}
          height={262}
          className={recuperar.logo}
        />
        <div className={styles.contenido}>
          <h1 id="titulo-recuperar">Recuperar contraseña</h1>
          <p>Ingresa el correo de tu cuenta para solicitar un enlace y crear una contraseña nueva.</p>
          <FormularioAcceso
            boton="Solicitar enlace"
            mensajePendiente="El envío de enlaces aún no está disponible."
          >
            <CampoAcceso
              id="correo"
              name="email"
              etiqueta="Correo electrónico"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="send"
              placeholder="correo@ejemplo.com"
              icono={<Mail size={18} aria-hidden="true" />}
            />
          </FormularioAcceso>
          <footer className={styles.pieAcceso}>
            <Link href="/login" className={styles.volver}>Volver al inicio de sesión</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
