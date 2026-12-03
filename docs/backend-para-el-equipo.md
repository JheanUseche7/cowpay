# Cómo seguimos con el backend de CowPay

## Qué dejamos preparado

Usamos PostgreSQL en la nube para compartir los datos de prueba, Prisma para leer y cambiar esos datos desde el servidor de Next.js, y Better Auth para manejar contraseñas y sesiones. En el [recorrido del modelo de datos](modelo-de-datos.md) dejamos cómo armamos el esquema, las migraciones y la conexión.

| Área | Qué tenemos en el código | Qué falta conectar |
| --- | --- | --- |
| SuperAdmin | Inicio y cierre de sesión, recuperación por correo, lista y ficha de restaurantes, creación y edición de restaurantes, desactivación y reactivación, y creación de Admin desde la ficha. | Completar la gestión de administradores y conectar el campo del logo. |
| Admin | Inicio y cierre de sesión, panel protegido y formulario para crear cuentas de Mesero, Cocina o Cajero en su restaurante. | Listar y editar el personal, preparar bajas lógicas y conectar las solicitudes de recuperación. Admin solicita recuperación a SuperAdmin. |
| Mesero | Inicio y cierre de sesión y panel protegido. Lo usamos como ejemplo de acceso del personal. | Conectar la solicitud de contraseña con el Admin de su restaurante. |
| Cocina y Caja | Modelos y configuración de autenticación por cargo. Las cuentas se pueden crear desde Admin. | Conectar sus formularios, rutas de autenticación y protección del panel siguiendo el ejemplo de Mesero. |
| Comensal | Modelo de cuenta y pantallas iniciales. | Conectar registro público, inicio y cierre de sesión. |

## Cómo probamos en nuestro computador

1. Recibimos los cambios del backend en nuestra rama siguiendo la [guía de trabajo colaborativo](trabajo-colaborativo.md). Si ya tenemos una tarea en curso, guardamos nuestro avance antes de traer esos cambios.
2. Desde la raíz de CowPay, ejecutamos `pnpm install` para instalar las dependencias y `pnpm exec prisma generate` para generar el cliente de Prisma que usa el código. Volvemos a generar ese cliente si recibimos cambios en `schema.prisma`.
3. Preparamos nuestro `.env` con la [guía de conexión compartida](modelo-de-datos.md#conectarnos-a-la-base-compartida-desde-cada-pc). Oscar comparte `DATABASE_URL` por privado y cada uno genera su `BETTER_AUTH_SECRET` en su PC. El `.env` se queda fuera de GitHub.
4. Ejecutamos `pnpm dev` para abrir CowPay en nuestro computador. Para probar un acceso de personal, entramos primero con nuestro SuperAdmin, creamos o elegimos un restaurante de prueba, creamos un Admin desde su ficha y, con ese Admin, creamos la cuenta en `/admin/personal`. En esa misma pantalla pulsamos **Abrir el enlace de acceso del restaurante** y elegimos el cargo para iniciar sesión.

El correo del personal es único por cargo y restaurante. Un administrador comparte el enlace de su restaurante con su equipo. En desarrollo, cada compañero abre ese enlace en su propia instancia de CowPay. Antes de aplicar la migración en la base compartida, hay que actualizar las instancias que se conectan a ella para que todas busquen el correo dentro del restaurante.

Las migraciones son los cambios de estructura de la base y quedan guardadas en `prisma/migrations`. Conservamos esos archivos en GitHub. Cuando haya una migración nueva para la base compartida, Oscar revisa el SQL y aplica la migración una vez con `pnpm exec prisma migrate deploy`. Los demás generamos nuestro cliente local cuando cambie el esquema. No necesitamos volver a crear las tablas ni correr el seed para probar la base compartida.

## Cómo conectamos un CRUD

CRUD significa **crear, consultar, editar y dar de baja**. Podemos seguir el código de restaurantes porque ya tenemos las cuatro operaciones. La baja de un restaurante cambia su estado a `INACTIVO` y podemos volver a `ACTIVO` desde su ficha.

| Lo que queremos hacer | Dónde lo vemos en CowPay |
| --- | --- |
| Crear | El [formulario de restaurante](../src/features/superadmin/pages/NuevoRestaurantePage.tsx) envía los datos a [la acción `crearRestaurante`](../src/app/superadmin/%28panel%29/restaurantes/nuevo/page.tsx), que guarda el registro. |
| Consultar | [La lista](../src/app/superadmin/%28panel%29/restaurantes/page.tsx) consulta varios con `findMany`. [La ficha](../src/app/superadmin/%28panel%29/restaurantes/%5Bid%5D/page.tsx) consulta uno por ID con `findUnique`. |
| Editar | En la ficha, `guardarCambios` revisa lo que llegó del formulario y guarda los cambios con `update`. |
| Dar de baja | En esa misma ficha, `cambiarEstado` guarda `INACTIVO` para desactivar o `ACTIVO` para reactivar. |

### Nuestro primer paso para completar Cuentas de personal

1. Abrimos [la pantalla de personal](../src/features/admin/pages/PersonalPage.tsx) y [su página en el servidor](../src/app/admin/%28panel%29/personal/page.tsx). El formulario llama a `crearPersonal`. Esa función revisa la sesión, valida los campos y usa Better Auth para crear la cuenta según el cargo elegido. Better Auth guarda un hash para verificar la contraseña al iniciar sesión.
2. Empezamos con un listado pequeño de Mesero. En la página del servidor, llamamos a `requerirSesionAdmin()`, tomamos `user.restauranteId` y consultamos los meseros que tengan ese mismo `restauranteId`. Pasamos a la pantalla solo los datos necesarios, como nombre y correo. Una vez funcione, hacemos lo mismo con Cocina y Caja.
3. Para edición, comprobamos la sesión dentro de la acción que guarda y buscamos la cuenta por **su ID y el `restauranteId` de la sesión**. Así un Admin solo puede actuar sobre su propio personal, aunque alguien cambie el ID que envía el formulario. Las cuentas de personal todavía necesitan un campo de estado para la baja lógica. Cuando lo agreguemos, también tendremos que verificar ese estado al iniciar sesión y al consultar una sesión abierta.
4. Probamos con dos restaurantes ficticios. Con el Admin del primero comprobamos que aparecen sus cuentas, que puede editar una de ellas cuando esa operación esté conectada y que no puede editar una del otro restaurante.

Para conectar los demás accesos, seguimos el [ejemplo de login de Mesero](modelo-de-datos.md#login-de-mesero-como-ejemplo-para-el-equipo). Así cada quien puede trabajar en su pantalla y reutilizar la base de autenticación del servidor.

## Logo del restaurante

`Restaurante.logoUrl` ya guarda la dirección de una imagen. Podemos probar con `/media/admin/arepique.jpeg`, que corresponde a un archivo en `public`. Queda pendiente conectar el campo al formulario de SuperAdmin y hacer que la [barra de Admin](../src/features/admin/components/AdminTopbar.tsx) muestre el logo de su restaurante. Después podemos dejar que el Admin lo cambie desde su propia cuenta, usando el `restauranteId` de su sesión. Para permitir que subamos archivos desde el computador, guardaremos las imágenes en un almacenamiento compartido y seguiremos guardando su dirección en `logoUrl`.
