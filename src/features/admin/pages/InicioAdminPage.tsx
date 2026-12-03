import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  CreditCard,
  Receipt,
  ShoppingBag,
  TrendingUp,
  TriangleAlert,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "../styles/InicioAdminPage.module.css";


/* =========================================================
   Datos de ejemplo (después vendrán de la base de datos)
   ========================================================= */

type Resumen = {
  titulo: string;
  valor: string;
  Icono: LucideIcon;
  color: "morado" | "azul" | "verde" | "naranja";
  nota?: string;
};

const resumenDelDia: Resumen[] = [
  { titulo: "Ventas del día", valor: "$2,450,000 COP", Icono: Wallet, color: "morado", nota: "+12% vs. ayer" },
  { titulo: "Pedidos activos", valor: "18", Icono: ShoppingBag, color: "azul" },
  { titulo: "Platos servidos hoy", valor: "124", Icono: UtensilsCrossed, color: "verde" },
  { titulo: "Ticket promedio", valor: "$45,000 COP", Icono: Receipt, color: "naranja" },
];

type Alerta = {
  nombre: string;
  detalle: string;
  nivel: "advertencia" | "critico";
};

const alertasInventario: Alerta[] = [
  { nombre: "Queso costeño", detalle: "Quedan sólo 2 kg", nivel: "advertencia" },
  { nombre: "Harina de maíz", detalle: "Quedan sólo 3 kg", nivel: "advertencia" },
  { nombre: "Aguacate", detalle: "Totalmente agotado", nivel: "critico" },
];

type Orden = {
  numero: string;
  platos: string;
  total: string;
  metodo: string;
  estado: "Completado" | "Procesando" | "Pendiente";
};

const ordenesRecientes: Orden[] = [
  { numero: "#1084", platos: "Arepa de choclo con queso x2, Limonada de coco x2", total: "$38,000 COP", metodo: "CowPay PSE", estado: "Completado" },
  { numero: "#1083", platos: "Picada mixta familiar x1, Arepa reina pepiada x2", total: "$75,000 COP", metodo: "CowPay Visa", estado: "Completado" },
  { numero: "#1082", platos: "Arepa de carne mechada x3, Jugo natural x3", total: "$52,000 COP", metodo: "CowPay Mastercard", estado: "Procesando" },
  { numero: "#1081", platos: "Arepa de choclo x1, Chocolito caliente x1", total: "$18,000 COP", metodo: "CowPay Nequi", estado: "Pendiente" },
  { numero: "#1080", platos: "Picada familiar x1, Gaseosa Colombiana 1.5L", total: "$110,000 COP", metodo: "CowPay PSE", estado: "Completado" },
];

const claseEstado = {
  Completado: styles.completado,
  Procesando: styles.procesando,
  Pendiente: styles.pendiente,
};

type PlatoVendido = { nombre: string; pedidos: number; foto: string };

const platosMasVendidos: PlatoVendido[] = [
  { nombre: "Arepa de choclo con queso", pedidos: 48, foto: "/media/admin/arepa-choclo.jpeg" },
  { nombre: "Arepa reina pepiada", pedidos: 36, foto: "/media/admin/arepa-reina-pepiada.jpeg" },
  { nombre: "Picada mixta familiar", pedidos: 28, foto: "/media/admin/picada-mixta.jpeg" },
  { nombre: "Arepa de carne mechada", pedidos: 22, foto: "/media/admin/arepa-carne-mechada.jpeg" },
];


/* =========================================================
    Pantalla: panel principal del administrador (/admin)
   ========================================================= */

export function InicioAdminPage({
  nombreAdministrador,
  nombreRestaurante,
  solicitudesPendientes,
}: {
  nombreAdministrador: string;
  nombreRestaurante: string;
  solicitudesPendientes: number;
}) {
  return (
    <div className={styles.pagina}>
      {/* Saludo */}
      <header>
        <h1 className={styles.titulo}>Buen día {nombreAdministrador}</h1>
        <p className={styles.subtitulo}>
          Aquí tienes el estado actual de {nombreRestaurante} y los cobros procesados con CowPay hoy.
        </p>
      </header>

      {solicitudesPendientes > 0 && (
        <p>
          <Link href="/admin/personal#solicitudes">
            {solicitudesPendientes === 1 ? "1 solicitud de contraseña pendiente" : `${solicitudesPendientes} solicitudes de contraseña pendientes`}
          </Link>
        </p>
      )}

      {/* Las 4 tarjetas de resumen */}
      <section className={styles.tarjetas} aria-label="Resumen del día">
        {resumenDelDia.map(({ titulo, valor, Icono, color, nota }) => (
          <article className={styles.tarjeta} key={titulo}>
            <div className={styles.tarjetaCabecera}>
              <p className={styles.tarjetaTitulo}>{titulo}</p>
              <span className={`${styles.iconoTarjeta} ${styles[color]}`}>
                <Icono size={16} aria-hidden="true" />
              </span>
            </div>
            <p className={styles.tarjetaValor}>{valor}</p>
            {nota && (
              <p className={styles.tarjetaNota}>
                <TrendingUp size={12} aria-hidden="true" />
                {nota}
              </p>
            )}
          </article>
        ))}
      </section>

      <div className={styles.columnas}>
        {/* Columna izquierda: alertas y platos más vendidos */}
        <div className={styles.columnaIzquierda}>
          <section className={styles.panel}>
            <div className={styles.panelCabecera}>
              <h2 className={styles.panelTitulo}>Alertas de Inventario</h2>
              <span className={styles.insignia}>3 críticos</span>
            </div>

            <ul className={styles.lista}>
              {alertasInventario.map(({ nombre, detalle, nivel }) => (
                <li
                  className={`${styles.alerta} ${nivel === "critico" ? styles.alertaCritica : styles.alertaAdvertencia}`}
                  key={nombre}
                >
                  <span className={styles.iconoAlerta}>
                    {nivel === "critico" ? (
                      <TriangleAlert size={16} aria-hidden="true" />
                    ) : (
                      <Clock size={16} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p className={styles.alertaNombre}>{nombre}</p>
                    <p className={styles.alertaDetalle}>{detalle}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelTitulo}>Platos más vendidos hoy</h2>

            <ol className={styles.lista}>
              {platosMasVendidos.map(({ nombre, pedidos, foto }, indice) => (
                <li className={styles.plato} key={nombre}>
                  <span className={styles.posicion}>{indice + 1}</span>
                  <Image src={foto} alt="" width={40} height={40} className={styles.fotoPlato} />
                  <div>
                    <p className={styles.platoNombre}>{nombre}</p>
                    <p className={styles.platoPedidos}>{pedidos} pedidos</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Columna derecha: órdenes recientes */}
        <section className={styles.panel}>
          <h2 className={styles.panelTitulo}>Órdenes Recientes (Pasarela CowPay)</h2>

          <div className={styles.tablaEnvoltura}>
            <table className={styles.tabla}>
              <thead>
                <tr>
                  <th>Orden</th>
                  <th>Platos</th>
                  <th>Total</th>
                  <th>Método pago</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {ordenesRecientes.map(({ numero, platos, total, metodo, estado }) => (
                  <tr key={numero}>
                    <td className={styles.numeroOrden}>{numero}</td>
                    <td>{platos}</td>
                    <td className={styles.total}>{total}</td>
                    <td>
                      <span className={styles.metodo}>
                        <CreditCard size={14} aria-hidden="true" />
                        {metodo}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.estado} ${claseEstado[estado]}`}>{estado}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
