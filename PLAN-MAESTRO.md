# Plan Maestro público · Jokxer HomeLab

[Vista visual: Resultados de recuperación a simple vista](README.md#resultados-de-recuperación-a-simple-vista)

[Inicio](README.md) · [Infraestructura](docs/infraestructura/infraestructura.md) · [Resultados de respaldo](docs/respaldos-y-continuidad/resultados-de-respaldo.md) · [Hosting](docs/infraestructura/hosting-web.md) · [Control Center](docs/control-center/control-center.md) · [En palabras simples](docs/EN-PALABRAS-SIMPLES.md)

## Propósito y alcance

Reutilizar equipos para aprender a operar una nube privada, recuperar datos y alojar proyectos web pequeños. Debian atiende almacenamiento y servicios ligeros; otro equipo con AnduinOS se reserva para juegos, virtualización, IA local y multimedia intensiva. La documentación pública explica el método sin exponer accesos ni configuraciones privadas.

## Estado actual

**Corte del 8 de diciembre de 2026 (Santo Domingo).** File Transfer cerró la integración de lectura y su respaldo de infraestructura; queda observar los ciclos por horario. Jokxer Cloud opera con UI v2.3; falta confirmar los recursos de marca en una copia programada. Database Center conectó ambos motores y obtuvo aprobación del acceso Crimson Graphite v1.1. Se mantienen pendientes la consolidación del paquete gráfico, la recuperación de ambos motores y la integración con Control Center. Este avance no cierra R.16.

[File Transfer](docs/respaldos-y-continuidad/file-transfer-respaldo-y-telemetria.md) · [Jokxer Cloud](docs/infraestructura/jokxer-cloud.md) · [Database Center](docs/infraestructura/jokxer-database-center.md).

**Corte del 05/12/2026:** cerraron **15/16 fases**. Control Center, Nextcloud y Hosting pasaron un ensayo integrado de recuperación. File Transfer tenía un portal HTTPS visible; aún no se habían probado la autenticación y la descarga externas. [Pruebas de recuperación](docs/respaldos-y-continuidad/recuperacion-nas-2026-12-05.md) · [File Transfer](docs/infraestructura/jokxer-file-transfer.md). Se actualiza el estado observado, no las fases ni el alcance.

**Corte visual y operativo del 07/12/2026:** [Control Center](docs/control-center/control-center.md#identidad-visual-v2--7-de-diciembre-de-2026) pasó del diseño anterior a la identidad V2. [File Transfer](docs/infraestructura/jokxer-file-transfer.md) documenta las versiones claro V5 y oscuro V7, los tres favicons y una descarga autenticada externa verificada por SHA-256. La descarga completa del enlace sin sesión sigue sin certificar. No cambia el cierre de R.16.

## Decisión transversal · Control Center

**Nuevo enfoque:** Control Center será la aplicación principal de desarrollo propio. Integrará estados, alertas y evidencia de servicios independientes mediante API y colectores, sin reemplazar sus interfaces ni ampliar los permisos del panel. [Arquitectura conceptual y alcance](docs/control-center/enfoque-control-center.md). Se conservan la distribución Debian/AnduinOS y la distinción entre servicios operativos, integración comprobada y módulos previstos.

## Historia y decisiones por fase

| Fase | Qué hice | Qué queda abierto |
|---|---|---|
| Base y almacenamiento | Reutilicé un equipo con Debian y reservé otro para cargas intensivas. | Revisar capacidad y continuidad antes de sumar servicios. |
| Nube privada | Desplegué Nextcloud, probé acceso autorizado y ejercité la sincronización en un escenario acotado. | Completar pruebas con más clientes de compartición. |
| Respaldo y recuperación | Incorporé controles de integridad, una copia independiente y restauraciones aisladas. Corregí una colisión de tareas y observé un disparo diario de Nextcloud tras el ajuste. | Verificar exportación y recepción semanales en su horario y ensayar la recuperación con el formato reproducible. |
| Hosting ligero | Portada pública recuperada y copia inspeccionada verificada en Windows. | Observar los siguientes ciclos externos programados y probar la configuración original; ya se sirvieron dos proyectos desde la copia del 5 de diciembre en laboratorio. |
| Control Center (monitorización) | HTTPS privado comprobado en el corte anterior; retorno del panel y del histórico confirmado tras reinicio. | Cerrar la comprobación remota desde otra red y validar el ciclo natural con una generación nueva. |
| Energía | Apagado preventivo validado físicamente, RTC verificado con suministro externo. | No automatizar el encendido tras cortes sin una prueba física favorable. |
| Nuevos servicios | File Transfer entró en operación y se integró al panel; Database Center pasó las pruebas iniciales con dos motores. | Consolidar respaldo e integración según el [catálogo por estado](README.md#catálogo-de-servicios). Jokxer.dev no se ha trasladado al NAS. |

## Tecnologías y para qué las uso

| Tecnología | Uso en el proyecto |
|---|---|
| Debian, Docker Compose, Nextcloud, MariaDB y Redis | Administrar la nube personal y mantener separados el servicio web, la base de datos y la caché. |
| Tailscale | Entrar a Nextcloud por una red privada desde equipos autorizados. No es la vía para visitar la portada pública. |
| Nginx y Cloudflare Tunnel | Servir páginas aisladas y publicar por HTTPS solo la portada provisional del portal académico, sin hacer pública la nube privada. [Caso de hosting](docs/infraestructura/hosting-web.md). |
| Resend | Enviar correo transaccional desde Nextcloud; consta una prueba de envío, no una medición sostenida de entregabilidad. |
| SQLite (Control Center) | Guardar y consultar el histórico. Se probó primero en laboratorio y después respondió el estado del motor en el NAS; aún falta comprobar operación sostenida. |
| React, TypeScript, Vite y Recharts | Presentar indicadores, vistas de servicios y series de tiempo en un tablero de solo lectura. |
| systemd y SHA-256 | Programar trabajos y comprobar la integridad de los archivos de respaldo. Una copia íntegra aún debe probarse en una restauración. |
| CloudBeaver Community, PostgreSQL y MariaDB | Administrar desde una consola privada dos motores independientes para proyectos. |

## Resultados y evidencia

- **Recuperación de Nextcloud:** 142 archivos en 24 carpetas escaneados sin errores. Se comprobó lectura, escritura y eliminación autenticadas usando un archivo de control; no se verificó cada archivo individualmente. [Resultados](docs/respaldos-y-continuidad/resultados-de-respaldo.md).
- **Imágenes Docker:** 3 de 3 imágenes y 36 de 36 capas verificadas; importadas en el equipo existente, sin demostrar una recuperación en un host vacío. [Resultados](docs/respaldos-y-continuidad/resultados-de-respaldo.md).
- **Programación:** un respaldo diario de Nextcloud completado en 41 segundos tras el ajuste. Es un evento observado, no una tasa de éxito ni evidencia de que los otros ciclos se hayan ejecutado en horario. [Resultados](docs/respaldos-y-continuidad/resultados-de-respaldo.md).
- **Hosting:** un sitio de muestra restaurado respondió HTTP 200 y devolvió el mismo contenido. La portada provisional se verificó por HTTPS; su portada se sirvió también desde una copia en un servidor temporal; no se reconstruyó la infraestructura de producción. [Hosting](docs/infraestructura/hosting-web.md).

- **Monitorización:** 75 comprobaciones del contrato de inventario, 133 del seguimiento adaptativo, 20 de integración y 19 de capacidad, superadas en suites separadas. Son resultados de laboratorio, no sensores desplegados ni disponibilidad medida. [Resultados y límites del Control Center](docs/control-center/control-center.md).

## Pendientes priorizados y próximos hitos

1. **Medir la automatización real.** Distinguir inicio, generación, recepción, integridad y restauración. Observar una generación nueva por horario.
2. **Ampliar las pruebas de recuperación.** Recuperar el sitio provisional y repetir la prueba de Nextcloud con la copia reproducible, en un entorno aislado.
3. **Cerrar la validación de la ruta remota de Windows.** Validar desde fuera de la LAN; distinguir en el panel estado del agente, alcance real y recibos activos o históricos.
4. **Evaluar la expansión.** Revisar capacidad, acceso, copia independiente y reversión antes de activar cualquier nuevo servicio.

## Sugerencias

- Usar el mismo formato de resultados para cada prueba: escenario, evidencia y límite.
- Mostrar en el panel el último resultado verificado y distinguirlo de una tarea que solo arrancó.
