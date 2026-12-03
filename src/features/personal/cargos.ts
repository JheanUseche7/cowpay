export const cargosPersonal = {
  MESERO: { nombre: "Mesero", ruta: "/mesero" },
  COCINA: { nombre: "Cocina", ruta: "/cocina" },
  CAJA: { nombre: "Cajero", ruta: "/caja" },
} as const;

export type CargoPersonal = keyof typeof cargosPersonal;

export function esCargoPersonal(valor: unknown): valor is CargoPersonal {
  return typeof valor === "string" && Object.hasOwn(cargosPersonal, valor);
}
