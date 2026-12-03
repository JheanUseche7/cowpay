import { ArrowRight, Search } from "lucide-react";
import styles from "../styles/InicioPublicoPage.module.css";
import PasosParaUsarCowpay from "../components/PasosParaUsarCowpay";
import stylesPasos from "../components/styles/PasosParaUsarCowpay.module.css";

export function InicioPublicoPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.textoHero}>
          <h1>
            El pago de tu mesa,
            <br />
            <span className={styles.verde}>sin esperar la cuenta.</span>
          </h1>

          <p>
            Escanea el QR de tu mesa, pide desde tu celular, divide la cuenta
            con quien quieras y paga. Sin filas, sin llamar al mesero tres
            veces, sin discutir quién pidió qué.
          </p>

          <div className={styles.botones}>
            <button className={styles.primario}>
              <ArrowRight size={18} />
              Crear cuenta gratis
            </button>
            <button className={styles.secundario}>
              <Search size={18} />
              Ver restaurantes
            </button>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>+120</strong>
              <span>Restaurantes aliados</span>
            </div>
            <div className={styles.stat}>
              <strong>4,8</strong>
              <span>Calificación promedio</span>
            </div>
            <div className={styles.stat}>
              <strong className={styles.verde}>-40%</strong>
              <span>Tiempo de espera</span>
            </div>
          </div>
        </div>

        <div className={styles.heroImage}>
          <img
            src="/media/publico/inicio1.png"
            alt="Dos personas pagando con CowPay desde el celular"
            className={styles.imagen}
          />
        </div>
      </section>

      <section className={styles.comoFunciona}>
        <span className={styles.etiqueta}>CÓMO FUNCIONA</span>
        <h2>Tres pasos y ya estás comiendo</h2>
        <p className={styles.subtitulo}>
          Sin descargar nada. El QR de la mesa abre CowPay en tu navegador o
          aplicación móvil y desde ahí haces todo.
        </p>

        <div className={stylesPasos.pasos}>
          <PasosParaUsarCowpay
            numero={1}
            titulo="Escanea el QR"
            texto="Cada mesa tiene su propio código. Al escanearlo, CowPay ya sabe en qué restaurante estás y en qué mesa te sentaste. No tienes que escribir nada."
          />
          <PasosParaUsarCowpay
            numero={2}
            titulo="Pide y disfruta"
            texto="Ves el menú con fotos, precios y lo que está agotado hoy. Escoges, agregas observaciones para la cocina y el pedido entra directo. Puedes seguir en vivo cómo va."
          />
          <PasosParaUsarCowpay
            numero={3}
            titulo="Paga o divide"
            texto="Cuando terminen, cada quien paga lo que consumió, en partes iguales o por el monto que ustedes definan. Con tarjeta, Nequi, PSE o efectivo."
          />
        </div>
      </section>

      <section className={styles.paracomensales}>
        <span className={styles.para}>PARA COMENSALES</span>
        <h2>Lo que puedes hacer con tu cuenta</h2>
        <p>
          Pedir no necesita cuenta. La cuenta te sirve para lo que pasa antes y
          después de la mesa.
        </p>

        <div className={styles.comensales}>
          <div className={styles.dividirsinpelear}>
            <div className={styles.dividir}>
              <h3>Divide sin pelear</h3>
              <p>
                Por consumo, en partes iguales, por porcentaje o monto manual.
                Las partes siempre suman exactamente el total de la mesa.
              </p>
            </div>
          </div>

          <div className={styles.reseñasvalen}>
            <div className={styles.reseñassi}>
              <h3>Reseñas que valen</h3>
              <p>
                Solo puede reseñar quien consumió y pagó allí. Se publican
                anónimas, así que nadie se siente vigilado.
              </p>
            </div>
          </div>

          <div className={styles.todohistorial}>
            <div className={styles.historial}>
              <h3>Todo tu historial</h3>
              <p>
                Cada visita queda con su recibo descargable, lo que pediste y
                cuánto pagaste. Útil cuando toca reportar gastos.
              </p>
            </div>
          </div>

          <div className={styles.tufavorito}>
            <div className={styles.favoritos}>
              <h3>Tus favoritos a la mano</h3>
              <p>
                Guarda los restaurantes que te gustan y vuelve a pedir lo mismo
                en dos toques.
              </p>
            </div>
          </div>

          <div className={styles.amigosguardados}>
            <div className={styles.amigos}>
              <h3>Amigos guardados</h3>
              <p>
                Los que siempre comen contigo quedan listos para asignarles su
                parte sin escribir nombres cada vez.
              </p>
            </div>
          </div>

          <div className={styles.avisospedido}>
            <div className={styles.avisos}>
              <h3>Avisos de tu pedido</h3>
              <p>
                Te decimos cuándo entró a cocina, cuándo está listo y cuándo se
                aprobó tu pago.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pararestaurantes}>
        <div className={styles.prestaurantes}>
          <h4>PARA RESTAURANTES</h4>
        </div>

        <div className={styles.restaurantetitulo}>
          <h2>Menos filas en caja, más mesas atendidas.</h2>
          <p>
            Tus clientes piden y pagan desde su celular. Tú recibes los pedidos
            directo en cocina, cobras más rápido y dejas de imprimir cartas cada
            vez que cambias un precio.
          </p>
          <ul>
            <li>✓ Menú digital que actualizas tú mismo, sin reimprimir nada</li>
            <li>✓ Los pedidos entran directo a la pantalla de cocina</li>
            <li>✓ La cuenta se divide sola: el mesero no hace cálculos</li>
            <li>✓ Reseñas verificadas de gente que sí comió en tu local</li>
          </ul>
        </div>

        <div className={styles.verplanes}>
          <button className={styles.boton}>
            <ArrowRight size={16} />
            Ver planes
          </button>
        </div>

        <div className={styles.paraimagen}>
          <img
            src="/media/publico/pararestaurantes.png"
            alt="Personas tomando algo"
          />
          <img
            src="/media/publico/pararestaurantes1.png"
            alt="Personas en un restaurante"
          />
          <img
            src="/media/publico/pararestaurantes3.png"
            alt="Personas viendo una pantalla"
          />
        </div>
      </section>
    </main>
  );
}
