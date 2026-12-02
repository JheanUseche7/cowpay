import Link from "next/link";

type NuevoRestaurantePageProps = {
  crearRestaurante: (datos: FormData) => Promise<void>;
  faltanCampos: boolean;
};

export function NuevoRestaurantePage({
  crearRestaurante,
  faltanCampos,
}: NuevoRestaurantePageProps) {
  return (
    <main>
      <h1>Agregar restaurante</h1>

      <form action={crearRestaurante}>
        <fieldset>
          <legend>Datos del negocio</legend>

          <div>
            <label htmlFor="nombre">Nombre comercial</label>
            <input id="nombre" name="nombre" required />
          </div>

          <div>
            <label htmlFor="nit">NIT</label>
            <input id="nit" name="nit" required />
          </div>
        </fieldset>

        {faltanCampos && <p role="alert">Completa el nombre y el NIT.</p>}

        <Link href="/superadmin/restaurantes">Cancelar</Link>
        <button type="submit">Crear restaurante</button>
      </form>
    </main>
  );
}
