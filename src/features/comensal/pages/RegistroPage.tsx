import styles from "../styles/RegistroPage.module.css";

export function RegistroPage() {
  return (
    <main className={styles.page}>
      <h1>Crear cuenta de comensal</h1>
      <form>
        <label htmlFor="nombre">Nombre completo</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          autoComplete="name"
          required
        />
      </form>
    </main>
  );
}
