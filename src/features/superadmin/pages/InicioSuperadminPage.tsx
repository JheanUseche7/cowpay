import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CircleAlert,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";
import styles from "../styles/InicioSuperadminPage.module.css";

const dias = [
  { dia: "Lun", altura: "42%" },
  { dia: "Mar", altura: "58%" },
  { dia: "Mié", altura: "49%" },
  { dia: "Jue", altura: "72%" },
  { dia: "Vie", altura: "65%" },
  { dia: "Sáb", altura: "84%" },
  { dia: "Dom", altura: "74%" },
];

const actividad = [
  {
    restaurante: "La Birra Bar",
    accion: "Actualización de plan premium",
    categoria: "Plan",
    fecha: "Hoy, 10:24 AM",
    estado: "Completado",
  },
  {
    restaurante: "Pizzería Nápoles",
    accion: "Solicitud de afiliación",
    categoria: "Solicitud",
    fecha: "Hoy, 09:15 AM",
    estado: "Pendiente",
  },
  {
    restaurante: "Sushi Club",
    accion: "Edición de menú digital",
    categoria: "Menú",
    fecha: "Ayer, 06:40 PM",
    estado: "Completado",
  },
  {
    restaurante: "Burger Joint",
    accion: "Reclamo de comisión",
    categoria: "Pagos",
    fecha: "Ayer, 02:11 PM",
    estado: "Revisión",
  },
];

export function InicioSuperadminPage() {
  const fecha = new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <h1>Buenos días, Superadmin</h1>
          <p>Aquí está el estado general de CowPay hoy.</p>
        </div>
        <div className={styles.date}>
          <CalendarDays size={16} aria-hidden="true" />
          <span>{fecha}</span>
        </div>
      </header>

      <p className={styles.demoNote}>Panel visual con datos de demostración</p>

      <section className={styles.metrics} aria-label="Indicadores generales">
        <article className={styles.metric}>
          <div className={styles.metricTop}>
            <span>Restaurantes activos</span>
            <span className={`${styles.metricIcon} ${styles.green}`}>
              <Building2 size={17} aria-hidden="true" />
            </span>
          </div>
          <strong>384</strong>
          <small className={styles.positive}>
            <ArrowUpRight size={13} aria-hidden="true" /> +12 este mes
          </small>
        </article>

        <article className={styles.metric}>
          <div className={styles.metricTop}>
            <span>Restaurantes suspendidos</span>
            <span className={`${styles.metricIcon} ${styles.red}`}>
              <Building2 size={17} aria-hidden="true" />
            </span>
          </div>
          <strong>12</strong>
          <small className={styles.negative}>
            <ArrowDownRight size={13} aria-hidden="true" /> -2 esta semana
          </small>
        </article>

        <article className={styles.metric}>
          <div className={styles.metricTop}>
            <span>Transacciones del día</span>
            <span className={`${styles.metricIcon} ${styles.blue}`}>
              <TrendingUp size={17} aria-hidden="true" />
            </span>
          </div>
          <strong>4,821</strong>
          <small className={styles.positive}>
            <ArrowUpRight size={13} aria-hidden="true" /> +8.4% vs ayer
          </small>
        </article>

        <article className={styles.metric}>
          <div className={styles.metricTop}>
            <span>Solicitudes por revisar</span>
            <span className={`${styles.metricIcon} ${styles.yellow}`}>
              <ClipboardCheck size={17} aria-hidden="true" />
            </span>
          </div>
          <strong>9</strong>
          <small className={styles.urgent}>
            <ArrowDownRight size={13} aria-hidden="true" /> Urgentes
          </small>
        </article>
      </section>

      <section className={styles.overview}>
        <article className={styles.chartCard}>
          <div className={styles.cardHeading}>
            <div>
              <h2>Volumen de transacciones</h2>
              <p>Últimos 7 días · valores de ejemplo</p>
            </div>
            <span className={styles.total}>Total semanal: $159k</span>
          </div>

          <div
            className={styles.chart}
            role="img"
            aria-label="Gráfico de ejemplo de transacciones durante los últimos siete días"
          >
            {dias.map(({ dia, altura }) => (
              <div className={styles.chartColumn} key={dia}>
                <div className={styles.barArea}>
                  <span className={styles.bar} style={{ height: altura }} />
                </div>
                <span className={styles.day}>{dia}</span>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.alertsCard}>
          <div className={styles.cardHeading}>
            <h2>Alertas del sistema</h2>
            <CircleAlert size={17} aria-hidden="true" />
          </div>
          <ul className={styles.alertList}>
            <li className={`${styles.alert} ${styles.alertRed}`}>
              <span className={styles.alertDot} />
              <span>Falla de conexión en la API de pagos del Banco Nacional.</span>
              <small>10m</small>
            </li>
            <li className={`${styles.alert} ${styles.alertYellow}`}>
              <span className={styles.alertDot} />
              <span>El restaurante “Burger Joint” superó el límite de intentos.</span>
              <small>1h</small>
            </li>
            <li className={`${styles.alert} ${styles.alertBlue}`}>
              <span className={styles.alertDot} />
              <span>Mantenimiento preventivo programado para las 02:00 AM.</span>
              <small>3h</small>
            </li>
          </ul>
        </article>
      </section>

      <section className={styles.activityCard}>
        <div className={styles.cardHeading}>
          <h2>Actividad reciente de restaurantes</h2>
          <span className={styles.historyLabel}>Actividad de demostración</span>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Restaurante</th>
                <th>Acción realizada</th>
                <th>Categoría</th>
                <th>Fecha y hora</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {actividad.map((fila) => (
                <tr key={`${fila.restaurante}-${fila.accion}`}>
                  <td className={styles.restaurantName}>{fila.restaurante}</td>
                  <td>{fila.accion}</td>
                  <td>{fila.categoria}</td>
                  <td>{fila.fecha}</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        fila.estado === "Completado"
                          ? styles.statusDone
                          : fila.estado === "Pendiente"
                            ? styles.statusPending
                            : styles.statusReview
                      }`}
                    >
                      {fila.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
