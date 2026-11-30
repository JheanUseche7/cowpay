import styles from ".styles/RestaurantesCowpay.module.css";

type TarjetasProps = {
  titulo: string;
  texto: string;
  numero: number;
  direccion: string;
  reseñas: string;
};

export default function RestaurantesCowpay({
  titulo,
  texto,
  numero,
  direccion,
  reseñas,
}: TarjetasProps) {
  return (
    <div className={styles.tarjeas}>
      <div className={styles.tarjeta}>
        <h4>{texto}</h4>
        <div className={styles.directo}>
          <p>{texto}</p>
          
        </div>
      </div>
    </div>
  );
}
