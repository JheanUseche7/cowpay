import Image from "next/image";
import styles from "../styles/EntrarPage.module.css";
import Link from "next/link";
import { User, LockKeyhole } from "lucide-react"

export function EntrarPage() {
  return (
    <main className={styles.page}>
      <section className={styles.imagen} aria-hidden="true"></section>
      <section className={styles.lado}>
        <form className={styles.contenedor} action="">
          <Image
          className={styles.logo}
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="Logo"
          width={200}
          height={100} />
          <p className={styles.formularios}>Ingresa a tu cuenta de mesero para iniciar el turno</p>
            <label className={styles.formularios}
            htmlFor="usuario/correo">Usuario/Correo:</label>
            <div className={styles.contenedorFormulario}>
              <User className={styles.icono} size={18}></User>
              <input className={styles.formularios} id="usuario/correo" type="email" placeholder="rx3card@gmail.com"/>
            </div>
            <label className={styles.formularios}
            htmlFor="contraseña">Contraseña:</label>
            <div className={styles.contenedorFormulario}>
              <LockKeyhole className={styles.icono} size={18}></LockKeyhole>
            <input className={styles.formularios} id="contraseña" type="password" placeholder="**********"/>
            </div>
            <button className={styles.boton}
            type="submit"><Link href={"/mesero"}>Iniciar sesion</Link></button>
            <Link className={styles.formularios}
            href={"/mesero/recuperar"}>Pedir cambio de contraseña al admin</Link>
        </form>
      </section>
    </main>
  );
}
