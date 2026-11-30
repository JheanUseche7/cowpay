import Image from "next/image";
import Link from "next/link";
import styles from "../styles/EntrarPage.module.css";


/* ---------- Campo reutilizable: etiqueta + input ---------- */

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
      <input id={id} type={tipo} defaultValue={valorEjemplo} />
    </div>
  );
}


/* ---------- Pantalla: login de administrador (/admin/entrar) ---------- */

export function EntrarPage() {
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
          <h1 className={styles.titulo}>Iniciar Sesión</h1>
          <p className={styles.subtitulo}>
            Accede al sistema de administración general
          </p>

          {/* Campos (visuales, sin validación) */}
          <CampoFormulario
            id="correo"
            etiqueta="Correo Electrónico"
            tipo="email"
            valorEjemplo="admin@cowpay.com"
          />
          <CampoFormulario
            id="clave"
            etiqueta="Contraseña"
            tipo="password"
            valorEjemplo="password"
          />

          {/* Acciones */}
          <Link href="/admin" className={styles.boton}>
            Iniciar sesión
          </Link>
          <Link href="/admin/recuperar" className={styles.enlace}>
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </section>
    </main>
  );
}