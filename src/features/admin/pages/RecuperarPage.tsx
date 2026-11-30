import styles from "../styles/RecuperarPage.module.css";
import Image from "next/image";
import Link from "next/link";

type CampoFormularioProps = {
  id: string;
  etiqueta: string;
  tipo: "email" | "password";
  valorEjemplo: string;
};

function CampoFormulario({ id, etiqueta, tipo, valorEjemplo }: CampoFormularioProps) {
  return (
    <div className={styles.campo}>
      <label htmlFor={id}>{etiqueta}</label>
      <input id={id} type={tipo} placeholder={valorEjemplo} />
    </div>
  );
}

export function RecuperarPage() {
  return (
      <main className={styles.pagina}>
      {/* Columna izquierda: imagen decorativa */}
      <section className={styles.imagen} aria-hidden="true" />

      {/* Columna derecha: tarjeta de inicio de sesión */}
      <section className={styles.lado}>
        <div className={styles.tarjeta}>
          {/* Cabecera */}
          <Image
            src="/media/compartido/logo-cowpay-removebg.png"
            alt="CowPay"
            width={120}
            height={33}
            className={styles.logo}
          />
          <h1 className={styles.titulo}>Recuperar contraseña</h1>
          <p className={styles.subtitulo}>
            Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña
          </p>

          {/* Campos (visuales, sin validación) */}
          <CampoFormulario
            id="correo"
            etiqueta="Correo Electrónico"
            tipo="email"
            valorEjemplo="admin@cowpay.com"
          />
          

          {/* Acciones */}
          <a href="https://mail.google.com" target="_blank" rel="noopener noreferrer" className={styles.boton}>
            Enviar correo de recuperación
          </a>
          <Link href="/admin/entrar"  className={styles.enlace}>
            Volver a iniciar sesión
          </Link>
        </div>
      </section>
    </main>
  );
}

