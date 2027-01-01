# Jokxer Database Center: dos motores, una consola privada

**Corte posterior · 1 ene.:** [protección cifrada, restauración lógica e inventario](../respaldos-y-continuidad/proteccion-centros-2027-01-01.md#database-center). 26 generaciones por destino; primera cifrada descifrada con 6/6 componentes, restauraciones lógicas de PostgreSQL/MariaDB/CloudBeaver, filtro v3 validado por separado. No se acredita arranque funcional de CloudBeaver restaurado ni ciclo automático v3. [Integración Control Center](../control-center/integracion-centros-2027-01-01.md).

**Seguimiento al 29 dic.:** [estado de acceso privado](../respaldos-y-continuidad/acceso-privado-2026-12-29.md). Los controles de 9 y 12 dic. muestran acceso de entrada y ruta privada en casa, no validación externa de la configuración vigente.

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Infraestructura](README.md) · [Diseño](../diseno/crimson-graphite.md)

Jokxer Database Center permite administrar PostgreSQL y MariaDB desde [CloudBeaver Community](https://dbeaver.com/docs/cloudbeaver/). Los motores son independientes de la base de datos interna de Nextcloud. La consola no publica los motores en Internet.

## Validación del panel · 17 de diciembre de 2026

El módulo **13 — Centro de bases de datos** mostró telemetría real de los tres servicios. PostgreSQL y MariaDB reportaron salud; CloudBeaver estaba en ejecución, sin comprobación de salud equivalente. El horario de la tarea programada coincidió con la hora local al revisar; eso no comprueba su siguiente ejecución. La restauración de CloudBeaver no se ha validado. [Corte operativo](bitacora-nas-2026-12-18.md).

## Corte histórico · 9 de diciembre de 2026

| Comprobación | Resultado y alcance |
|---|---|
| Recuperación de datos | Se completó una restauración lógica aislada de PostgreSQL y otra de MariaDB. No incluye restaurar la consola CloudBeaver. |
| Respaldo programado | Se observó una ejecución automática. Queda comprobar la continuidad de los próximos ciclos. |
| Integración con Control Center | Se desplegó la vista de bases de datos con alertas diferenciadas. Se verificaron 6 de 6 recursos del despliegue por HTTPS; esta prueba no sustituye la revisión de la pantalla de Database Center. |
| Acceso privado | Se comprobó de forma manual el acceso remoto; no equivale a monitorización continua. |

**Qué falta verificar:** restaurar CloudBeaver, revisar específicamente la pantalla de Database Center, comprobar que los cambios de Nginx persisten tras reiniciar y repetir la comprobación externa tras la limpieza. La recuperación general R.16 sigue abierta. [Ver el corte operativo del Plan Maestro](../../PLAN-MAESTRO.md#corte-operativo-del-9-de-diciembre).

La entrada respondió por HTTPS desde Windows tras recuperar la conexión local. La ruta Tailscale se comprobó antes de la limpieza. [Cierre de conectividad](../respaldos-y-continuidad/conectividad-nas-2026-12-09.md).

## Corte histórico · 8 de diciembre de 2026

| Comprobación | Resultado al 8 de diciembre de 2026 (Santo Domingo) |
|---|---|
| Portal administrativo privado | Respondió por HTTPS con certificado válido. |
| PostgreSQL y MariaDB | Ambos motores se conectaron desde la consola y pasaron pruebas funcionales con datos desechables. No se usaron cuentas de superusuario para las pruebas administrativas. |
| Operación durante el cambio visual | Los dos motores permanecieron saludables y no se reiniciaron al desplegar la personalización de CloudBeaver. |
| Identidades de acceso | Las cuentas administrativas se diferenciaron por servicio. Tras corregir la autenticación de PostgreSQL, se comprobó la conexión de ambos motores desde la interfaz. |

**Qué se corrigió.** La primera comprobación visual pedía el archivo de estilos por HTTP y recibía una redirección, no el CSS esperado. El intento se revirtió. Se verificó el despliegue por HTTPS y se compararon los archivos servidos con los originales del paquete, sin relajar la política de transporte.

**Pendientes registrados en ese corte:** persistencia de la conexión guardada tras cerrar sesión, aislamiento de futuras cuentas por proyecto, respaldo y restauración funcional de ambos motores. La integración de su telemetría con Control Center no se da por hecha. La identidad [Crimson Graphite v1.1](../diseno/crimson-graphite.md) fue aprobada en la pantalla de acceso; eso no certifica las pruebas funcionales pendientes.
