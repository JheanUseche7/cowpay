import styles from "../styles/RestaurantesPage.module.css";
import Link from "next/link";

type RestaurantesPageProps = {
  restaurantes: { id: string; nombre: string; nit: string }[];
};

export function RestaurantesPage({ restaurantes }: RestaurantesPageProps) {
  return (
    <main className={styles.page}>
      <h1>Restaurantes</h1>
      <Link href="/superadmin/restaurantes/nuevo">Agregar</Link>

      {restaurantes.length === 0 ? (
        <p>Todavía no hay restaurantes registrados.</p>
      ) : (
        <ul>
          {restaurantes.map((restaurante) => (
            <li key={restaurante.id}>
              <Link href={`/superadmin/restaurantes/${restaurante.id}`}>
                {restaurante.nombre}
              </Link>
              {" (NIT " + restaurante.nit + ")"}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
