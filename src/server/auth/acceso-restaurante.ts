import { prisma } from "../db/prisma";

export type RestauranteDeAcceso = { id: string; nombre: string };
type CargoDeAcceso = "mesero" | "cocina" | "caja";

export function rutaLoginPersonal(cargo: CargoDeAcceso, restauranteId?: string) {
  const ruta = `/${cargo}/login`;
  return restauranteId ? `${ruta}?restaurante=${encodeURIComponent(restauranteId)}` : ruta;
}

export async function obtenerRestauranteDeAcceso(id: string | string[] | undefined) {
  if (typeof id !== "string" || !id || id.length > 100) return null;

  return prisma.restaurante.findUnique({ where: { id }, select: { id: true, nombre: true } });
}
