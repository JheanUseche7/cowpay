import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { RestaurantesPage } from "../../../../features/superadmin/pages/RestaurantesPage";
import { authSuperAdmin } from "../../../../server/auth/superadmin";
import { prisma } from "../../../../server/db/prisma";

export default async function Page() {
  const session = await authSuperAdmin.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/superadmin/login");
  }

  const restaurantes = await prisma.restaurante.findMany({
    select: { id: true, nombre: true, nit: true },
    orderBy: { nombre: "asc" },
  });

  return <RestaurantesPage restaurantes={restaurantes} />;
}
