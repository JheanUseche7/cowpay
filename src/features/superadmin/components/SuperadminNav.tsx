import Link from "next/link";
import styles from "../styles/SuperadminNav.module.css";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authSuperAdmin } from "../../../server/auth/superadmin";

async function cerrarSesion() {
  "use server";

  await authSuperAdmin.api.signOut({ headers: await headers() });
  redirect("/superadmin/login");
}

export function SuperadminNav() {
  return (
    <nav className={styles.nav} aria-label="Navegación de Superadmin de Cowpay">
      <Link href="/superadmin">operacion-cowpay</Link>
      <Link href="/superadmin/solicitudes">solicitudes</Link>
      <Link href="/superadmin/solicitudes/4">Detalle</Link>
      <Link href="/superadmin/restaurantes">restaurantes</Link>
      <Link href="/superadmin/restaurantes/4">Detalle</Link>
      <form action={cerrarSesion}>
        <button type="submit">Cerrar sesión</button>
      </form>
    </nav>
  );
}
