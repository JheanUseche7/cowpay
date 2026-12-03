import Link from "next/link";
import styles from "../styles/PersonalPage.module.css";

export function PersonalPage({
  crearPersonal,
  resultado,
  enlacePersonal,
}: {
  crearPersonal: (datos: FormData) => Promise<void>;
  resultado?: string;
  enlacePersonal: string;
}) {
  return (
    <section className={styles.page}>
      <h1>Cuentas de personal</h1>
      <p><Link href={enlacePersonal}>Abrir el enlace de acceso del restaurante</Link> para compartirlo con tu equipo.</p>

      <form className={styles.formulario} action={crearPersonal}>
        <label>
          Nombre completo
          <input name="nombre" autoComplete="off" required />
        </label>

        <label>
          Correo electrónico
          <input name="correo" type="email" autoComplete="off" required />
        </label>

        <label>
          Cargo
          <select name="cargo" defaultValue="" required>
            <option value="" disabled>Selecciona un cargo</option>
            <option value="mesero">Mesero</option>
            <option value="cocina">Cocina</option>
            <option value="caja">Cajero</option>
          </select>
        </label>

        <label>
          Contraseña inicial
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />
        </label>

        <button type="submit">Crear cuenta</button>
      </form>

      {resultado === "creado" && <p role="status">Cuenta creada.</p>}
      {resultado === "campos" && <p role="alert">Revisa los campos del formulario.</p>}
      {resultado === "correo-ocupado" && <p role="alert">Este correo electrónico ya está en uso para este cargo en tu restaurante.</p>}
      {resultado === "error" && <p role="alert">No se pudo crear la cuenta. Intenta de nuevo en un momento.</p>}
    </section>
  );
}
