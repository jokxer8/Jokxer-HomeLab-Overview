# Jokxer Database Center: dos motores, una consola privada

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Infraestructura](README.md) · [Diseño](../diseno/crimson-graphite.md)

Jokxer Database Center permite administrar PostgreSQL y MariaDB desde [CloudBeaver Community](https://dbeaver.com/docs/cloudbeaver/). Los motores son independientes de la base de datos interna de Nextcloud. La consola no publica los motores en Internet.

| Comprobación | Resultado al 8 de diciembre de 2026 (Santo Domingo) |
|---|---|
| Portal administrativo privado | Respondió por HTTPS con certificado válido. |
| PostgreSQL y MariaDB | Ambos motores se conectaron desde la consola y pasaron pruebas funcionales con datos desechables. No se usaron cuentas de superusuario para las pruebas administrativas. |
| Operación durante el cambio visual | Los dos motores permanecieron saludables y no se reiniciaron al desplegar la personalización de CloudBeaver. |
| Identidades de acceso | Las cuentas administrativas se diferenciaron por servicio. Tras corregir la autenticación de PostgreSQL, se comprobó la conexión de ambos motores desde la interfaz. |

**Qué se corrigió.** La primera comprobación visual pedía el archivo de estilos por HTTP y recibía una redirección, no el CSS esperado. El intento se revirtió. Se verificó el despliegue por HTTPS y se compararon los archivos servidos con los originales del paquete, sin relajar la política de transporte.

**Siguiente comprobación:** persistencia de la conexión guardada tras cerrar sesión, aislamiento de futuras cuentas por proyecto, respaldo y restauración funcional de ambos motores. La integración de su telemetría con Control Center no se da por hecha. La identidad [Crimson Graphite v1.1](../diseno/crimson-graphite.md) fue aprobada en la pantalla de acceso; eso no certifica las pruebas funcionales pendientes.
