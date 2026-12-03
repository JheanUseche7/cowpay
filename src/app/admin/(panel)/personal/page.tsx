import { redirect } from "next/navigation";
import { PersonalPage } from "../../../../features/admin/pages/PersonalPage";
import { requerirSesionAdmin } from "../../../../server/auth/admin";
import { accesosPersonal } from "../../../../server/auth/personal";

async function crearPersonal(datos: FormData) {
  "use server";

  const { user } = await requerirSesionAdmin();
  const { restauranteId } = user;
  const nombre = datos.get("nombre");
  const correo = datos.get("correo");
  const password = datos.get("password");
  const cargo = datos.get("cargo");

  if (
    typeof nombre !== "string" || !nombre.trim() ||
    typeof correo !== "string" || !correo.trim() ||
    typeof password !== "string" || password.length < 8 || password.length > 128 ||
    (cargo !== "mesero" && cargo !== "cocina" && cargo !== "caja")
  ) {
    redirect("/admin/personal?alta=campos");
  }

  const { auth, buscarPorCorreo } = accesosPersonal[cargo];
  const email = correo.trim().toLowerCase();
  let resultado = "error";

  try {
    if (await buscarPorCorreo(email)) {
      resultado = "correo-ocupado";
    } else {
      const alta = await auth.api.signUpEmail({
        body: {
          name: nombre.trim(),
          email,
          password,
          restauranteId,
        },
      }).catch(() => null);

      // Better Auth puede devolver un usuario ficticio si otra alta ganó la carrera.
      const cuenta = await buscarPorCorreo(email);
      if (cuenta) resultado = cuenta.id === alta?.user.id ? "creado" : "correo-ocupado";
    }
  } catch {
    resultado = "error";
  }

  if (resultado === "error") {
    console.error("No se pudo crear la cuenta de personal.");
  }

  redirect(`/admin/personal?alta=${resultado}`);
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ alta?: string }>;
}) {
  await requerirSesionAdmin();
  const { alta } = await searchParams;

  return <PersonalPage crearPersonal={crearPersonal} resultado={alta} />;
}
