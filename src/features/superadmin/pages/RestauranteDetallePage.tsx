import styles from "../styles/RestauranteDetallePage.module.css";
import type { EstadoRestaurante } from "../../../generated/prisma/enums";

type RestauranteDetallePageProps = {
  restaurante: { nombre: string; nit: string; estado: EstadoRestaurante };
  guardarCambios: (datos: FormData) => Promise<void>;
  cambiarEstado: (datos: FormData) => Promise<void>;
  faltanCampos: boolean;
  resultadoAdmin?: string;
  crearAdmin: (datos: FormData) => Promise<void>;
};

export function RestauranteDetallePage({
  restaurante,
  guardarCambios,
  cambiarEstado,
  faltanCampos,
  resultadoAdmin,
  crearAdmin,
}: RestauranteDetallePageProps) {
  return (
    <main className={styles.page}>
      <h1>{restaurante.nombre}</h1>
      <p>
        <strong>Estado:</strong>{" "}
        {restaurante.estado === "ACTIVO" ? "Activo" : "Inactivo"}
      </p>
      <form action={guardarCambios}>
        <div>
          <label htmlFor="nombre">Nombre comercial</label>
          <input
            id="nombre"
            name="nombre"
            defaultValue={restaurante.nombre}
            required
          />
        </div>

        <div>
          <label htmlFor="nit">NIT</label>
          <input id="nit" name="nit" defaultValue={restaurante.nit} required />
        </div>

        {faltanCampos && <p role="alert">Completa el nombre y el NIT.</p>}

        <button type="submit">Guardar cambios</button>
      </form>
      {restaurante.estado === "ACTIVO" ? (
        <details>
          <summary>Dar de baja</summary>
          <p>¿Quieres marcar este restaurante como inactivo?</p>
          <form action={cambiarEstado}>
            <button type="submit" name="estado" value="INACTIVO">
              Confirmar baja
            </button>
          </form>
        </details>
      ) : (
        <form action={cambiarEstado}>
          <button type="submit" name="estado" value="ACTIVO">
            Reactivar
          </button>
        </form>
      )}
      <section>
        <h2>Crear administrador</h2>

        <form action={crearAdmin}>
          <div>
            <label htmlFor="nombreAdmin">Nombre completo</label>
            <input id="nombreAdmin" name="nombreAdmin" required />
          </div>

          <div>
            <label htmlFor="correoAdmin">Correo electrónico</label>
            <input id="correoAdmin" name="correoAdmin" type="email" required />
          </div>

          <div>
            <label htmlFor="passwordAdmin">Contraseña inicial</label>
            <input
              id="passwordAdmin"
              name="passwordAdmin"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>

          <button type="submit">Crear administrador</button>
        </form>

        {resultadoAdmin === "creado" && (
          <p role="status">Administrador creado.</p>
        )}
        {resultadoAdmin === "campos" && <p role="alert">Revisa los campos.</p>}
        {resultadoAdmin === "error" && (
          <p role="alert">No se pudo crear la cuenta.</p>
        )}
      </section>
    </main>
  );
}
