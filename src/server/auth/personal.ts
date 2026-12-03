import { AsyncLocalStorage } from "node:async_hooks";
import { betterAuth, type DBAdapter, type DBTransactionAdapter } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "../db/prisma";

type ModeloPersonal = "Mesero" | "Cocina" | "Cajero";

const restauranteDeAcceso = new AsyncLocalStorage<string>();

export function conRestauranteDePersonal<T>(restauranteId: string, operar: () => T) {
  return restauranteDeAcceso.run(restauranteId, operar);
}

function limitarBusquedaPorCorreo(adapter: DBTransactionAdapter): DBTransactionAdapter {
  return {
    ...adapter,
    async findOne(busqueda) {
      if (busqueda.model !== "user" || !busqueda.where.some(({ field }) => field === "email")) {
        return adapter.findOne(busqueda);
      }

      // La búsqueda por correo necesita el restaurante, incluso durante el alta.
      const restauranteId = restauranteDeAcceso.getStore();
      if (!restauranteId) return null;

      return adapter.findOne({
        ...busqueda,
        where: [...busqueda.where, { field: "restauranteId", value: restauranteId }],
      });
    },
  };
}

function crearBaseDePersonal() {
  const adapterPersonal = prismaAdapter(prisma, { provider: "postgresql", transaction: true });

  return (options: Parameters<typeof adapterPersonal>[0]): DBAdapter => {
    const adapter = adapterPersonal(options);

    return {
      ...limitarBusquedaPorCorreo(adapter),
      transaction: (operar) =>
        adapter.transaction((transaccion) => operar(limitarBusquedaPorCorreo(transaccion))),
    };
  };
}

export function atenderAccesoPersonal(area: string, handler: (request: Request) => Promise<Response>) {
  return (request: Request) => {
    const ruta = new URL(request.url).pathname.replace(/\/+$/, "");
    if (request.method !== "POST" || ruta !== `/api/auth/${area}/sign-in/email`) {
      return handler(request);
    }

    const restauranteId = request.headers.get("x-cowpay-restaurante");
    if (!restauranteId || restauranteId.length > 100) {
      return new Response(null, { status: 400 });
    }

    return conRestauranteDePersonal(restauranteId, () => handler(request));
  };
}

function configurarAccesoPersonal(modelo: ModeloPersonal, area: string) {
  return betterAuth({
    basePath: `/api/auth/${area}`,
    advanced: { cookiePrefix: `cowpay-${area}` },
    // Conecta Better Auth con PostgreSQL por medio de Prisma.
    database: crearBaseDePersonal(),
    user: {
      modelName: modelo,
      additionalFields: {
        restauranteId: { type: "string", required: true },
      },
    },
    account: { modelName: `Credencial${modelo}` },
    session: { modelName: `Session${modelo}` },
    verification: { modelName: `Verificacion${modelo}` },
    emailAndPassword: { enabled: true, autoSignIn: false },
    disabledPaths: ["/sign-up/email", "/update-user"],
    plugins: [nextCookies()],
  });
}

export const accesosPersonal = {
  mesero: {
    auth: configurarAccesoPersonal("Mesero", "mesero"),
    buscarPorCorreo: (email: string, restauranteId: string) =>
      prisma.mesero.findUnique({ where: { restauranteId_email: { restauranteId, email } }, select: { id: true } }),
  },
  cocina: {
    auth: configurarAccesoPersonal("Cocina", "cocina"),
    buscarPorCorreo: (email: string, restauranteId: string) =>
      prisma.cocina.findUnique({ where: { restauranteId_email: { restauranteId, email } }, select: { id: true } }),
  },
  caja: {
    auth: configurarAccesoPersonal("Cajero", "caja"),
    buscarPorCorreo: (email: string, restauranteId: string) =>
      prisma.cajero.findUnique({ where: { restauranteId_email: { restauranteId, email } }, select: { id: true } }),
  },
};
