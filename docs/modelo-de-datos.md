# Modelo de datos para los accesos de CowPay

Vamos a usar este modelo en KAN-99 para definir qué datos necesita el servidor al iniciar sesión y al decidir a qué panel puede entrar cada persona. Primero acordamos las reglas y después las llevamos a un esquema de Prisma para PostgreSQL.

## Restaurante

Vamos a guardar un `id` y un `nombre` por restaurante. El `id` identifica al restaurante aunque cambie su nombre.

## Cuenta

Vamos a guardar un `id`, un `nombre`, un `correo`, un `rol` y un `restauranteId`. Vamos a empezar con correo y contraseña para todos los roles. Cada correo identifica una sola cuenta.

| Rol | Restaurante asociado | Creación de la cuenta |
| --- | --- | --- |
| `SUPERADMIN` | Ninguno | Vamos a inicializar únicamente nuestra cuenta de superadmin al preparar la base. |
| `ADMIN` | Obligatorio | Superadmin crea la cuenta para el restaurante correspondiente. |
| `MESERO`, `COCINA`, `CAJERO` | Obligatorio | El administrador crea la cuenta para su propio restaurante. |
| `COMENSAL` | Ninguno | El comensal se registra por su cuenta desde el formulario público. |

Cuando una cuenta pertenece a un restaurante, su `restauranteId` apunta al `id` de ese restaurante. Por ejemplo, si Arepique tiene el ID `r1`, una cuenta con rol `MESERO` y `restauranteId = r1` puede acceder al panel de mesero y a los datos permitidos de Arepique. Vamos a comprobar el rol y el restaurante en el servidor.

## Decisiones pendientes

- Vamos a elegir una biblioteca de autenticación mantenida antes de definir cómo se almacenan las credenciales y las sesiones. Vamos a guardar las contraseñas en forma de hash, un valor que permite comprobarlas sin guardar el texto original.
- Vamos a acordar cómo crear las cuentas necesarias para la demo mientras las pantallas de gestión están en el backlog. Mantenemos la regla de inicializar únicamente nuestra cuenta de superadmin.
