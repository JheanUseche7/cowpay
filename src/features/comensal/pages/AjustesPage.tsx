import { LogOut, UserRound } from "lucide-react";
import styles from "../styles/InicioComensalPage.module.css";

export function AjustesPage() {
  return (
    <main className={styles.page}>
      <header className={styles.titulo}><h1>Mi perfil</h1></header>
      <section className={styles.tarjeta} aria-labelledby="titulo-perfil">
        <UserRound className={styles.icono} size={22} aria-hidden="true" />
        <h2 id="titulo-perfil">Datos de la cuenta</h2>
        <p>Los datos de tu perfil se mostrarán al conectar el inicio de sesión.</p>
        <button type="button" className={styles.cerrarSesion} disabled>
          <LogOut size={17} aria-hidden="true" /> Cerrar sesión
        </button>
      </section>
    </main>
  );
}
