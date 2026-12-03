import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../../../features/admin/styles/PersonalPage.module.css";
import { obtenerRestauranteDeAcceso, rutaLoginPersonal } from "../../../server/auth/acceso-restaurante";

const accesos = [
  { ruta: "mesero", nombre: "Mesero" },
  { ruta: "cocina", nombre: "Cocina" },
  { ruta: "caja", nombre: "Caja" },
] as const;

export default async function Page({ params }: { params: Promise<{ restauranteId: string }> }) {
  const { restauranteId } = await params;
  const restaurante = await obtenerRestauranteDeAcceso(restauranteId);
  if (!restaurante) notFound();

  return (
    <main className={styles.page}>
      <h1>Acceso del personal</h1>
      <p>{restaurante.nombre}. Elige tu cargo para iniciar sesión.</p>
      <ul>
        {accesos.map(({ ruta, nombre }) => (
          <li key={ruta}>
            <Link href={rutaLoginPersonal(ruta, restaurante.id)}>
              {nombre}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
