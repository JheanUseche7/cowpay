import { Check, Clock } from "lucide-react";
import { MINUTOS_LIMITE, type PedidoCocina } from "../datosEjemplo";
import styles from "../styles/TarjetaPedido.module.css";

type TarjetaPedidoProps = {
  pedido: PedidoCocina;
  onAvanzar: (id: number) => void;
};

// Texto del botón según la columna en la que está el pedido.
const textoBoton = {
  recibido: "Marcar en preparación",
  preparacion: "Marcar listo",
  listo: "Confirmar entrega",
};

// Color del reloj: verde a tiempo, amarillo cerca del límite, rojo pasado.
function claseTiempo(minutos: number) {
  if (minutos >= MINUTOS_LIMITE) return styles.tiempoPasado;
  if (minutos >= MINUTOS_LIMITE - 5) return styles.tiempoAlerta;
  return styles.tiempoNormal;
}

export function TarjetaPedido({ pedido, onAvanzar }: TarjetaPedidoProps) {
  const minutosTexto = String(pedido.minutos).padStart(2, "0");

  return (
    <article className={styles.tarjeta}>
      <header className={styles.encabezado}>
        <div>
          <h3>Mesa {pedido.mesa}</h3>
          <p>
            #{pedido.id} · {pedido.mesero}
          </p>
        </div>
        <span className={claseTiempo(pedido.minutos)}>
          <Clock size={14} aria-hidden="true" />
          {minutosTexto}:00
        </span>
      </header>

      <ul className={styles.platos}>
        {pedido.platos.map((plato) => (
          <li key={plato.nombre}>
            <span className={styles.cantidad}>{plato.cantidad}×</span>
            <div>
              <p className={styles.nombrePlato}>{plato.nombre}</p>
              {plato.nota && <p className={styles.nota}>{plato.nota}</p>}
            </div>
          </li>
        ))}
      </ul>

      {pedido.observacion && (
        <p className={styles.observacion}>{pedido.observacion}</p>
      )}

      {pedido.estado === "listo" && (
        <p className={styles.entregado}>
          <Check size={14} aria-hidden="true" />
          Listo para el mesero
        </p>
      )}

      <button
        type="button"
        className={
          pedido.estado === "listo" ? styles.botonSecundario : styles.boton
        }
        onClick={() => onAvanzar(pedido.id)}
      >
        {pedido.estado === "listo" && <Check size={16} aria-hidden="true" />}
        {textoBoton[pedido.estado]}
      </button>
    </article>
  );
}
