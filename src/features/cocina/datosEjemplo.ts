// Datos fijos de demostración. Más adelante vendrán del backend.

export type EstadoPedido = "recibido" | "preparacion" | "listo";

export type PlatoPedido = {
  cantidad: number;
  nombre: string;
  nota?: string;
};

export type PedidoCocina = {
  id: number;
  mesa: number;
  mesero: string;
  minutos: number;
  estado: EstadoPedido;
  platos: PlatoPedido[];
  observacion?: string;
};

export const turnoEjemplo = {
  hora: "8:42 p.m.",
  nombre: "Turno noche",
};

// Contadores que no cambian en la demostración.
export const resumenTurnoEjemplo = {
  tiempoPromedio: "14 min",
  atendidosEnTurno: 23,
};

// Después de estos minutos, el pedido se marca como pasado de tiempo.
export const MINUTOS_LIMITE = 15;

export const pedidosEjemplo: PedidoCocina[] = [
  {
    id: 249,
    mesa: 2,
    mesero: "Andrés",
    minutos: 1,
    estado: "recibido",
    platos: [
      { cantidad: 2, nombre: "Bandeja paisa", nota: "Sin chicharrón" },
      { cantidad: 1, nombre: "Limonada de coco" },
    ],
  },
  {
    id: 250,
    mesa: 3,
    mesero: "Camila",
    minutos: 4,
    estado: "recibido",
    platos: [
      { cantidad: 1, nombre: "Ajiaco santafereño" },
      { cantidad: 2, nombre: "Jugo de mango", nota: "Uno en leche" },
    ],
    observacion: "Sin cilantro en el ajiaco, la señora es alérgica.",
  },
  {
    id: 246,
    mesa: 5,
    mesero: "Andrés",
    minutos: 16,
    estado: "preparacion",
    platos: [
      { cantidad: 1, nombre: "Trucha al ajillo", nota: "Punto medio" },
      { cantidad: 1, nombre: "Patacón con hogao" },
      { cantidad: 2, nombre: "Limonada natural" },
    ],
  },
  {
    id: 247,
    mesa: 8,
    mesero: "Camila",
    minutos: 11,
    estado: "preparacion",
    platos: [
      { cantidad: 3, nombre: "Arepa de choclo", nota: "Una sin queso" },
      { cantidad: 1, nombre: "Chocolate santafereño" },
    ],
    observacion: "Mesa con niños, servir tibio.",
  },
  {
    id: 245,
    mesa: 1,
    mesero: "Camila",
    minutos: 18,
    estado: "listo",
    platos: [
      { cantidad: 1, nombre: "Sancocho de gallina", nota: "Sin cebolla" },
      { cantidad: 1, nombre: "Arroz blanco" },
    ],
  },
];
