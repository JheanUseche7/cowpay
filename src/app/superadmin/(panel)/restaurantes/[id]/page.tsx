import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { RestauranteDetallePage } from "../../../../../features/superadmin/pages/RestauranteDetallePage";
import { authSuperAdmin } from "../../../../../server/auth/superadmin";
import { authAdmin } from "../../../../../server/auth/admin";
import { prisma } from "../../../../../server/db/prisma";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; admin?: string }>;
};

export default async function Page({ params, searchParams }: PageProps) {
  const session = await authSuperAdmin.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/superadmin/login");
  }

  const { id } = await params;

  const restaurante = await prisma.restaurante.findUnique({
    where: { id },
    select: { nombre: true, nit: true, estado: true },
  });

  if (!restaurante) {
    notFound();
  }

  const rutaFicha = `/superadmin/restaurantes/${id}`;
  const { error, admin } = await searchParams;

  async function guardarCambios(datos: FormData) {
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
      redirect(`${rutaFicha}?error=campos`);
    }

    await prisma.restaurante.update({
      where: { id },
      data: { nombre: nombre.trim(), nit: nit.trim() },
    });

    revalidatePath("/superadmin/restaurantes");
    revalidatePath(rutaFicha);
    redirect(rutaFicha);
  }

  async function cambiarEstado(datos: FormData) {
    "use server";

    const session = await authSuperAdmin.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      redirect("/superadmin/login");
    }
    const estado = datos.get("estado");

    if (estado !== "ACTIVO" && estado !== "INACTIVO") {
      redirect(rutaFicha);
    }

    await prisma.restaurante.update({
      where: { id },
      data: { estado },
    });

    revalidatePath(rutaFicha);
    redirect(rutaFicha);
  }
  async function crearAdmin(datos: FormData) {
    "use server";

    const session = await authSuperAdmin.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      redirect("/superadmin/login");
    }

    const name = datos.get("nombreAdmin");
    const email = datos.get("correoAdmin");
    const password = datos.get("passwordAdmin");

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      redirect(`${rutaFicha}?admin=campos`);
    }

    let resultado = "error";

    try {
      const { user } = await authAdmin.api.signUpEmail({
        body: {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          restauranteId: id,
        },
      });

      const cuenta = await prisma.admin.findUnique({
        where: { id: user.id, restauranteId: id },
        select: { id: true },
      });

      if (cuenta) {
        resultado = "creado";
      }
    } catch {
      console.error("No se pudo crear la cuenta de administrador.");
    }

    redirect(`${rutaFicha}?admin=${resultado}`);
  }

  return (
    <RestauranteDetallePage
      restaurante={restaurante}
      guardarCambios={guardarCambios}
      faltanCampos={error === "campos"}
      cambiarEstado={cambiarEstado}
      resultadoAdmin={admin}
      crearAdmin={crearAdmin}
    />
  );
}
