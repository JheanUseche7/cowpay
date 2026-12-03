# Base del backend de CowPay

En `backEnd` dejamos preparado el esquema de PostgreSQL, la primera migración y la conexión que usa nuestro servidor. Abajo conservamos cómo preparamos la base inicial. Para probar el login de SuperAdmin desde nuestros equipos, seguimos [la guía de la base compartida](#conectarnos-a-la-base-compartida-desde-cada-pc).

## Qué hice y cómo lo hice

| Qué preparé | Cómo lo hice y para qué sirve |
| --- | --- |
| Herramientas del backend | Instalé Better Auth para el inicio y cierre de sesión. Agregué Prisma 7, su cliente, el adaptador de PostgreSQL, `pg` y `dotenv`. `dotenv` permite que los comandos de Prisma lean la configuración de `.env`. |
| Permisos de instalación | pnpm pidió autorización para los scripts de instalación de `prisma` y `@prisma/engines`. Los aprobé con `pnpm approve-builds` y la decisión quedó guardada en `pnpm-workspace.yaml`. |
| Modelo de datos | Usé `pnpm exec prisma init --datasource-provider postgresql` para preparar Prisma. En [schema.prisma](../prisma/schema.prisma) fuimos agregando los modelos y revisándolos con `pnpm exec prisma validate`. |
| Base de desarrollo | Arranqué PostgreSQL en mi PC con `pnpm exec prisma dev --name cowpay`. Copié las direcciones de conexión a mi `.env` y comprobé que Prisma se conectaba con la consulta `SELECT 1;`. |
| Primera migración | Ejecuté `pnpm exec prisma migrate dev --name init_cowpay`. La [migración](../prisma/migrations/20261201022803_init_cowpay/migration.sql) contiene el SQL para crear las tablas, las claves y las relaciones. |
| Cliente de Prisma | Ejecuté `pnpm exec prisma generate`. Prisma leyó el esquema y creó el cliente de TypeScript en `src/generated/prisma`. En [prisma.ts](../src/server/db/prisma.ts) usamos `DATABASE_URL` y el adaptador de PostgreSQL para preparar el cliente que va a importar el código del servidor. |

## Cómo quedaron las cuentas

| Modelo | Cómo entra | Restaurante |
| --- | --- | --- |
| `SuperAdmin` | Correo y contraseña | Administra CowPay. Su cuenta es la única que vamos a inicializar al preparar la base. |
| `Admin` | Correo y contraseña | Administra el restaurante indicado en su `restauranteId`. |
| `Mesero`, `Cocina` y `Cajero` | Correo y contraseña | Cada cuenta pertenece al restaurante indicado en su `restauranteId`. |
| `Comensal` | Usuario o correo, más contraseña | Se registra por su cuenta y puede visitar distintos restaurantes. |

Cada modelo guarda el correo real en `email`. Como `@unique` se aplica por tabla, podemos usar un correo una vez como SuperAdmin y otra vez como Comensal. Para el nombre de usuario de Comensal vamos a tratar `Rx3card` y `rx3card` como el mismo usuario. Configuraremos ese comportamiento con Better Auth al conectar el acceso.

`Restaurante` guarda `id`, nombre, NIT y logo opcional. En las cuentas del restaurante, `restauranteId` guarda el ID y `restaurante` permite consultar el negocio con Prisma. Desde el restaurante podemos consultar sus administradores, meseros, cuentas de cocina y cajeros.

Ya definimos `SessionSuperAdmin`, `CredencialSuperAdmin` y `VerificacionSuperAdmin`. Son las tablas que Better Auth va a usar para las sesiones, la contraseña protegida y las solicitudes temporales. La regla de dos horas para la sesión de SuperAdmin se aplicará cuando configuremos Better Auth.

## Punto donde paramos antes de implementar el login

- Ya probamos que Prisma llega a PostgreSQL con `SELECT 1;`, guardamos la primera migración y generamos el cliente.
- Dejamos escrito el cliente compartido en `src/server/db/prisma.ts`. Su primera consulta desde la aplicación queda pendiente.
- La última revisión de tipos se detuvo porque `.next/types/validator.ts` todavía apunta a `/admin/entrar`. En el código actual esa página está en `/admin/login`. Primero regeneramos los tipos de Next.js y luego volvemos a revisar.
- Nos falta configurar Better Auth, inicializar la única cuenta de SuperAdmin, probar su login y logout, proteger el panel en el servidor y dejar el ejemplo de integración.
- Vamos a acordar cómo disponer de las cuentas de Admin y del personal para la demo mientras las pantallas de gestión sigan en el backlog. El registro de Comensal irá por su formulario público.

## Cómo reviso y publico mi rama

En Warp, desde la carpeta `cowpay`, detengo con `Ctrl+C` el servidor de Next.js si tengo `pnpm dev` corriendo. Después ejecuto:

```powershell
pnpm exec next typegen
pnpm exec tsc --noEmit
```

El primer comando vuelve a generar los tipos con las rutas actuales. El segundo revisa los tipos del proyecto. Si todavía sale un error, reviso qué ruta o archivo menciona antes de dar la comprobación por pasada. El archivo `.next/types/validator.ts` lo genera Next.js.

Con `git status --short --branch` compruebo que sigo en `backEnd` y veo qué archivos cambiaron. Selecciono la documentación y los archivos de la base:

```powershell
git add -- .gitignore package.json pnpm-lock.yaml pnpm-workspace.yaml prisma7.config.ts prisma/schema.prisma prisma/migrations src/server/db/prisma.ts docs/modelo-de-datos.md
git diff --cached --name-status
```

`git add` prepara los archivos para el commit. `git diff --cached --name-status` muestra los que quedaron seleccionados. Las direcciones de mi `.env`, `node_modules`, `.next`, `next-env.d.ts` y `src/generated/prisma` se quedan en mi equipo. Subimos el esquema y la migración para que cada compañero pueda generar el cliente y crear sus tablas en su base.

Cuando la lista esté bien y la revisión de tipos pase, guardo el avance y subo la rama:

```powershell
git commit -m "KAN-94: preparar base de datos de CowPay"
git push -u origin backEnd
```

El commit guarda el avance en mi PC. El push sube `backEnd` a GitHub y `-u` vincula mi rama local con la remota. Después abro un PR de `backEnd` hacia `main` y pido revisión. En ese PR mostramos la base que ya preparamos y dejamos el login como el siguiente trabajo.

## Cómo seguimos trabajando en equipo

- **Mientras revisamos el PR**, Useche sigue con la landing. Samuel sigue con Mesero. Palma sigue con los accesos y paneles iniciales de Admin y SuperAdmin. Evanz sigue con Cocina y Caja. Cada uno trabaja en su rama y puede probar sus pantallas con datos de ejemplo.
- **Cuando el PR entre a `main`**, actualizamos nuestras copias con el recorrido de [trabajo colaborativo](trabajo-colaborativo.md#5-empezar-una-tarea-nueva). Quien ya tiene una tarea en curso conserva su rama. Si necesita esta base en esa tarea, guarda su avance y sigue el paso de [recibir cambios del equipo en su rama](trabajo-colaborativo.md#6-continuar-mañana-con-la-misma-tarea).
- **Para trabajar solo en pantallas**, cuando ya tengan esta base integrada ejecutamos `pnpm install` para recibir las nuevas dependencias, `pnpm exec prisma generate` para preparar el cliente local y `pnpm dev` para abrir la aplicación. Las pantallas con datos de ejemplo pueden avanzar sin arrancar PostgreSQL.
- **Para probar el backend en equipo**, usamos la misma base en Prisma Postgres y cada uno arranca CowPay en su PC. Seguimos [los pasos de conexión](#conectarnos-a-la-base-compartida-desde-cada-pc).
- **Para conectar accesos y operaciones**, consultamos la [guía de backend para el equipo](backend-para-el-equipo.md) y el [ejemplo de Mesero](#login-de-mesero-como-ejemplo-para-el-equipo). Ahí vemos qué podemos reutilizar y qué falta conectar en cada área.

En Jira seguimos separando pantalla, backend e integración. El PR de esta base sirve como evidencia de KAN-94. La prueba de login hará parte de KAN-95 y la conexión de cada área se sigue en su propia tarjeta.

## Conectarnos a la base compartida desde cada PC

Vamos a usar PostgreSQL en la nube para que todos veamos los mismos datos de prueba. Cada uno abre su copia de CowPay en su propio computador. Si uno crea un restaurante de prueba, los demás pueden verlo al recargar su copia de CowPay cuando la pantalla esté conectada a la base.

### 1. Preparamos las dependencias y el cliente de Prisma

Abrimos Warp en la raíz de `cowpay`, donde está `package.json`. Con los cambios del backend ya disponibles en nuestra copia, ejecutamos estos comandos en orden.

```powershell
pnpm install
pnpm exec prisma generate
```

`pnpm install` instala las dependencias del proyecto. `pnpm exec` usa el Prisma instalado en CowPay y `prisma generate` prepara el cliente TypeScript para que nuestro código pueda consultar la base. Esperamos que ambos comandos terminen correctamente.

### 2. Configuramos nuestro `.env`

En esa misma terminal ejecutamos una vez el comando de Better Auth.

```powershell
pnpm dlx auth@latest secret
```

`pnpm dlx` descarga y ejecuta la herramienta de Better Auth para este comando. `secret` genera la clave que usa nuestra copia de CowPay para firmar las cookies de sesión. Copiamos el resultado en `BETTER_AUTH_SECRET`. Cada uno genera su propia clave y la guarda en su PC. [Comando `secret` de Better Auth](https://better-auth.com/docs/concepts/cli#secret)

Creamos o abrimos el archivo `.env` en la raíz de `cowpay` y completamos estas líneas. Si ya teníamos una `DATABASE_URL` local, la comentamos con `#` para tener una sola `DATABASE_URL` activa.

```dotenv
DATABASE_URL="pega aquí la conexión de pruebas con pooling"
BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_SECRET="pega aquí tu clave recién generada"
```

- `DATABASE_URL` apunta a la base compartida de pruebas. Usamos la dirección de Prisma con **Connection pooling** encendido. Oscar nos comparte esa dirección por privado porque incluye una contraseña. [Conexión a Prisma Postgres](https://www.prisma.io/docs/postgres/database/connecting-to-your-database)
- `BETTER_AUTH_URL` indica dónde abre CowPay en nuestro PC. Usamos `http://localhost:3000` si trabajamos en el puerto 3000. Si iniciamos Next.js en otro puerto, ponemos el que corresponde a nuestra copia.
- `BETTER_AUTH_SECRET` es la clave que acabamos de generar en nuestro PC. Compartimos la plantilla de arriba y guardamos nuestro `.env` fuera de GitHub.

### 3. Arrancamos CowPay y probamos el login

Desde la raíz de `cowpay` ejecutamos `pnpm dev`. Este comando arranca el servidor local de Next.js. Si ya lo teníamos abierto cuando editamos `.env`, lo detenemos con `Ctrl+C` y lo volvemos a ejecutar para que lea los cambios. Abrimos `/superadmin/login` en la dirección que muestra Warp y entramos con nuestro propio correo y contraseña de SuperAdmin.

Para esta prueba arrancamos solo `pnpm dev`. La base compartida ya tiene las tablas y las cuentas se preparan una vez en esa base. Para aplicar una migración nueva, Oscar usa la conexión directa en `DIRECT_URL`, que es la que lee primero [nuestra configuración de Prisma](../prisma7.config.ts). Conservamos `prisma/migrations` en GitHub para poder aplicar los mismos cambios en otros entornos.

## Login de Mesero como ejemplo para el equipo

Creamos la cuenta desde **Admin → Cuentas de personal**. En esa misma pantalla abrimos el enlace de acceso del restaurante, elegimos **Mesero** y entramos con el correo y la contraseña de esa cuenta.

- Reutilizamos [la configuración del personal](../src/server/auth/personal.ts) para escoger las tablas y la cookie de cada cargo. [La ruta de Mesero](../src/app/api/auth/mesero/%5B...all%5D/route.ts) conecta esa configuración con la API.
- En [el formulario de Mesero](../src/features/mesero/pages/EntrarPage.tsx), enviamos el correo y la contraseña a Better Auth con `signIn.email`.
- Comprobamos la sesión en el servidor con [requerirSesionMesero](../src/server/auth/mesero.ts). Cuando conectemos operaciones con datos, usamos el `restauranteId` de esa sesión para acceder al restaurante correcto.
- Al pulsar **Cerrar sesión**, [la acción del servidor](../src/server/auth/mesero-actions.ts) cierra la sesión de Mesero y vuelve al formulario de acceso del mismo restaurante.
