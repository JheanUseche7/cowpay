import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NuevoRestaurantePage } from "../../../../../features/superadmin/pages/NuevoRestaurantePage";
import { authSuperAdmin } from "../../../../../server/auth/superadmin";
import { prisma } from "../../../../../server/db/prisma";

async function crearRestaurante(datos: FormData) {
  "use server";

  const session = await authSuperAdmin.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/superadmin/login");
  }

  const nombre = datos.get("nombre");
  const nit = datos.get("nit");

  if (
    typeof nombre !== "string" ||
    !nombre.trim() ||
    typeof nit !== "string" ||
    !nit.trim()
  ) {
    redirect("/superadmin/restaurantes/nuevo?error=campos");
  }

  await prisma.restaurante.create({
    data: { nombre: nombre.trim(), nit: nit.trim() },
  });

  revalidatePath("/superadmin/restaurantes");
  redirect("/superadmin/restaurantes");
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <NuevoRestaurantePage
      crearRestaurante={crearRestaurante}
      faltanCampos={error === "campos"}
    />
  );
}
