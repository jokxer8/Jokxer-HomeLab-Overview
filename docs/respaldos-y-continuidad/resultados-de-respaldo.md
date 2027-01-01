# Respaldos y recuperación del Jokxer HomeLab

**Corte posterior · 1 ene.:** [protección cifrada de Database Center y Document Center](proteccion-centros-2027-01-01.md), primera copia de infraestructura comprobada, pruebas lógicas, alcance y ciclos pendientes. No incluye datos de aplicaciones o de usuario.

**1 ene.:** [Recuperación del 1 de enero](../infraestructura/bitacora-nas-2027-01-01.md). 14 paquetes existentes revalidados y huella del recibo coincidente entre extremos; sin nuevas descargas, eliminaciones ni restauración. Se conservaron umbrales de vigencia.

[Volver al proyecto](../../README.md) · [Arquitectura pública](../../README.md#infraestructura-desplegada)

Resultados observados durante las pruebas, no una comprobación en vivo.

## Preparación de Document Center · 29 de diciembre de 2026

[Ver preparación y límites de validación](document-center-respaldo-2026-12-29.md): dos componentes creados y comprobados sintácticamente; no constituyen una nueva copia ni una restauración acreditada.

## Recuperación integrada · 5 de diciembre de 2026

Una copia del Control Center conservada en Windows se verificó por SHA-256 antes y después de devolverla a Debian para el ensayo. La consolidación comprobó **27/27 controles** para Control Center, Hosting y Nextcloud. Los **15/15 controles del ciclo matutino** no acreditan el siguiente envío semanal externo. [Método, resultados y límites por sistema](recuperacion-nas-2026-12-05.md).

## Recepción recuperada por red local · 3 de diciembre de 2026

Con el cliente VPN sin servicio, Windows recibió dos generaciones pendientes del Control Center por LAN. Se conciliaron **7/7 generaciones** activas en SSD, USB y Windows, sin pendientes en ese corte. La tarea se lanzó a petición y no se restauraron esas generaciones como parte de la comprobación. No se extiende esta prueba a Nextcloud o Hosting. [Caso y límites](continuidad-nas-2026-12-03.md).

## Verificación anterior · 1 de diciembre de 2026

La copia nueva del backend quedó cotejada en SSD y USB y recibida en Windows (11/11 archivos internos). Hosting se recibió por separado (7/7 archivos web). El ensayo de restauración de referencia del backend, 9/9 rutas en aislamiento, corresponde a una generación anterior. [Pruebas y límites](continuidad-nas-2026-12-01.md#qué-quedó-funcionando).

## Qué se comprobó

**Actualización del 30 de noviembre:** nueva generación de Hosting inspeccionada y cotejada con Windows por SHA-256; todavía no restaurada. En una línea de recuperación distinta, el backend del Control Center se inició en aislamiento, respondió en **9/9 rutas** y mantuvo su histórico operativo durante la prueba. Se cotejaron **3/3 paquetes y 36/36 archivos internos** antes de retirar reversiblemente una exportación; no se borraron copias originales. [Caso de continuidad](continuidad-nas-2026-11-30.md).

Los resultados de la tabla inferior corresponden a la revisión anterior.

| Prueba | Resultado | Límite |
|---|---|---|
| Restauración desde copia independiente anterior | 142 archivos en 24 carpetas, sin errores de escaneo. Descarga autenticada idéntica y creación, verificación y eliminación de un archivo de control. | No se verificaron todos los archivos uno por uno ni se midió el tiempo de recuperación. |
| Transferencia de la exportación reproducible | SHA-256 coincidente entre el NAS y Windows. Tras regenerar la misma instantánea, Windows reconoció el archivo ya verificado y no lo descargó otra vez. | Reproducibilidad demostrada para la instantánea ensayada; falta restaurar desde el formato nuevo. |
| Tarea de Windows | Lanzamiento de prueba desde el Programador, autenticación SSH asistida, bitácora y código de salida 0. | En ese lanzamiento no había una transferencia pendiente; la transferencia con datos se ensayó por separado. |
| Auditoría de copias | Dos copias portátiles íntegras en el inventario final, incluida la histórica protegida; retención y bitácoras comprobadas. | Una copia independiente del equipo no equivale a una copia fuera de la ubicación física. |
| Imágenes Docker | 3/3 imágenes respaldadas, 36/36 capas únicas verificadas con SHA-256, copia independiente e importación de las tres en el host existente. | No incluye la restauración de datos y configuración en un host vacío. |

## Operación programada y hosting

| Comprobación | Resultado | Límite |
|---|---|---|
| Nextcloud diario | Primer disparo exitoso tras los ajustes: 26 de noviembre; 41 segundos, integridad SHA-256 y salida de mantenimiento correctas | Es una ejecución observada, no una tasa histórica |
| Hosting: sitio de muestra | HTTP 200 y contenido idéntico por SHA-256 tras restaurar en Nginx aislado | No equivale a restaurar el portal provisional |
| Hosting diario | Disparo programado observado el 27 de noviembre; éxito del servicio reportado | La consulta no recalculó hashes ni verificó recepción externa |
| Hosting: copia integral | Recepción independiente en Windows con SHA-256 coincidente durante el ensayo asistido | No equivale a una recepción por horario natural ni a probar la recuperación integral |

Los registros diario, semanal y mensual del primer archivo local de hosting compartían un mismo archivo físico mediante enlaces duros. [Alcance del hosting](../infraestructura/hosting-web.md).

## Qué falta validar

- Auditar la integridad del archivo generado por el disparo diario de hosting observado y comprobar las primeras exportaciones dominicales programadas de Nextcloud y hosting.
- Primera recepción dominical programada en Windows. La autenticación SSH y la limpieza de las exportaciones siguen siendo asistidas.
- Restauración funcional del portal provisional y del nuevo formato de Nextcloud, ensayo completo desde cero y una copia adicional fuera de la ubicación física.

Los indicadores de operación pendientes son **ejecuciones programadas exitosas / previstas** en un periodo definido y **tiempo de recuperación** hasta comprobar acceso autenticado a archivos. Las pruebas manuales no se cuentan como disparos automáticos.

## Evidencia para cerrar una ejecución programada

Registra estos puntos para **la misma ejecución**. Un servicio puede mostrar éxito de un ensayo anterior aunque el temporizador de hoy todavía no haya disparado.

| Qué comprobar | Qué anotar | Qué no demuestra por sí solo |
|---|---|---|
| Disparo programado | Fecha, hora y origen del disparo; si ocurrió tras una demora, anotarla. | Que el respaldo terminó. |
| Resultado del servicio | Fin de la ejecución y resultado, asociados al mismo disparo. | Que el archivo llegó a otro equipo. |
| Integridad del archivo | Identificador de la copia y coincidencia de SHA-256 con su manifiesto. | Que se puede restaurar un servicio. |
| Recepción en Windows, si aplica | Hora de recepción, archivo local verificado y si hubo ayuda para autenticarse. | Que la recepción fue desatendida cuando se necesitó intervención. |

Si falta una evidencia, marca ese punto como **sin comprobar**. Este criterio complementa los estados de solo lectura del [Control Center](../control-center/control-center.md); no cambia el corte de los resultados anteriores.

[Volver a resultados en la portada](../../README.md#resultados-verificables)

## Qué se puede concluir de cada comprobación

| Si ves esto | Puedes afirmar | No puedes afirmar |
|---|---|---|
| El temporizador figura activo | La tarea está configurada. | Que haya creado una copia nueva. |
| La copia llegó a Windows con SHA-256 coincidente | El destino recibió los mismos bytes de la generación verificada. | Que el servicio ya se restauró. |
| El backend inicia en aislamiento y consulta su histórico | La aplicación funcionó en ese entorno de prueba. | Que se reconstruyó el NAS en un equipo vacío. |
| Un recibo pasa al historial tras el retiro | Se conserva evidencia de la entrega pasada. | Que el paquete siga disponible para descargar. |

La [bitácora del incidente](continuidad-nas-2026-11-30.md) muestra la diferencia con ejemplos del proyecto.
