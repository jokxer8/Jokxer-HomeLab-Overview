# Jokxer NAS Control Center

**Corte posterior · 1 ene. 19:15 AST:** [integración de los dos centros](integracion-centros-2027-01-01.md). Módulo 16 nuevo, 13 ampliado, panel, protección, alertas e historial; 17 métricas nuevas (685 catálogo), doce reglas especializadas y 6/6 vistas revisadas. Cero errores de captura, alertas y mantenimiento en la muestra posterior; siguen pendientes exportación, gráfico secundario y verificaciones transversales.

**1 ene.:** Control Center respondió por HTTPS desde LAN y Kelvin confirmó su funcionamiento. Flujo de recepción y validador recuperados con 14 paquetes existentes revalidados (0 nuevos, 0 eliminados), huellas coincidentes, sin modificar controles; no certifica restauración. [Recuperación del 1 de enero](../infraestructura/bitacora-nas-2027-01-01.md).

**[Abrir la guía de la demo descargable](../../demos/control-center/README.md):** tres estados con datos ficticios, sin acceso al NAS.

## Media Center · cierre de pruebas de escritorio del 18 de diciembre

La reproducción activa se comprobó en 1.46; la nueva compilación superó 6/6 recursos HTTPS y 4/4 coincidencias SHA-256 (1.47.19), y la inspección visual del módulo en Windows/LAN 12/12 (1.47.20). No se acredita otra red, móvil ni recuperación integral. [Corte actualizado](../infraestructura/bitacora-nas-2026-12-29.md).

## Media Center · corte anterior del 18 de diciembre de 2026

La vista privada **15 — Centro multimedia** ya recibe la telemetría de Jellyfin y se verificó en escritorio. La muestra incluyó **6 bibliotecas y 146 canciones**. Tras corregir los permisos de los archivos estáticos se comprobó el tipo de contenido de los **5 recursos** revisados. Queda pendiente confirmar una reproducción en curso y cómo se presenta la telemetría degradada. [Bitácora y alcance](../infraestructura/bitacora-nas-2026-12-18.md).

## Media Center · 15 de diciembre de 2026

Se comprobó la salud de Jellyfin desde el NAS por el enlace privado. El próximo paso es incorporar ese estado al panel con el mismo patrón de lectura que DNS Shield. El colector y la vista de Media Center siguen pendientes. [Ver el alcance y las pruebas](../infraestructura/bitacora-nas-2026-12-15.md).

## Supervisión de hosting · 12 de diciembre de 2026

Control Center ya consulta el dominio oficial de la portada de la Dra. Mu-Kien Sang Ben. El corte registró HTTP 200 en la ruta local y en la pública. Esto comprueba el acceso en ese momento, no la restauración desde una copia. [Migración y validaciones del portal](../infraestructura/hosting-web.md#migración-e-identidad-del-portal--12-de-diciembre-de-2026).

La supervisión multiservidor de [Jokxer DNS Shield](../infraestructura/jokxer-dns-shield.md) funciona en su propia aplicación. DNS Shield quedó integrado en modo de lectura en el corte del 13 de diciembre. Esto no equivale al selector global NAS/AnduinOS del Plan Maestro. [Ver el corte](../infraestructura/bitacora-nas-2026-12-14.md).

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Respaldos](../respaldos-y-continuidad/resultados-de-respaldo.md) · [Hosting](../infraestructura/hosting-web.md)

## Nuevo enfoque de arquitectura

**Nuevo enfoque:** Control Center será la aplicación principal de desarrollo propio. Integrará estados, alertas y evidencia de servicios independientes mediante API y colectores, sin reemplazar sus interfaces ni ampliar los permisos del panel. [Ver el mapa de servicios y el alcance aprobado](enfoque-control-center.md). El panel actual sigue siendo privado y de solo lectura.

## Reseña: de un tablero de estado a una consola de diagnóstico

[Ver la galería de identidades](../diseno/identidades-jokxer.md).

El punto de partida fue un tablero para ver si el NAS respondía. Construí la interfaz en React, TypeScript y Vite, con gráficas en Recharts; una API de solo lectura alimenta el panel y SQLite conserva el historial. El salto más importante fue pasar de **ver un estado** a poder explicar si se trata de una falla, de un dato no evaluable o de un cambio que solo se aprecia en el histórico. El panel no administra ni modifica el servidor.

### Identidad visual V2 · 7 de diciembre de 2026

<img src="../../assets/identidad/emblema-control-center-v2.png" alt="Emblema V2 original: J blanca, arco rojo, tres servidores y borde dorado" width="128">

El emblema original reúne **una J blanca y tres servidores**, rodeados por trazos rojo y ámbar y un marco dorado sobre negro carbón. El favicon de 64 × 64 resume ese símbolo; el logotipo de 384 × 384 tiene espacio para mostrarlo completo. En la cabecera, el logotipo pasó de 48 a 64 px, con menos relleno y borde dorado para separarlo visualmente del emblema verde de File Transfer.

El despliegue de marca pasó **9/9 comprobaciones de integridad de archivos**. El ajuste de cabecera pasó **3/3 verificaciones de huellas de CSS** y se comprobó el acceso HTTPS privado. **V2 designa la identidad gráfica**, no una versión nueva de la API ni del panel completo. La marca se observó en el entorno desplegado; todavía falta reflejar esos mismos recursos en el código fuente que se usa para reconstruirlo. En la captura del despliegue se ve la marca en la cabecera, una navegación lateral y tarjetas que separan alertas de disponibilidad. La captura real aparece en la [portada de HomeLab](../../README.md#control-center). Los indicadores corresponden al momento de la captura. Las imágenes históricas de abajo usan datos simulados y muestran el diseño anterior.

## Evolución funcional

**Corte del 30 de noviembre:** 11 vistas iniciales; explorador y diagnósticos avanzados; panel desplegado por HTTPS privado, con 5/5 rutas de solo lectura comprobadas. En ese corte todavía no se habían probado el acceso desde otra red ni un nuevo arranque. [Caso de continuidad](../respaldos-y-continuidad/continuidad-nas-2026-11-30.md).

## Versión revisada · 1 de diciembre de 2026

Amplié el panel con diagnóstico de discos, protección eléctrica, resiliencia del servidor web y búsqueda de servicios. Las alertas distinguen una falla confirmada de un dato no evaluable. La versión pasó 8/8 verificaciones visuales y 5/5 consultas API desde otra red autorizada. [Cambios y límites](../respaldos-y-continuidad/continuidad-nas-2026-12-01.md#qué-cambió-en-el-aplicativo). Las capturas existentes ilustran la versión anterior con datos simulados.

## Validación operativa · 3 de diciembre de 2026

El panel volvió tras el reinicio controlado y el histórico siguió creciendo. La recuperación posterior de los servicios principales fue 9/9 y el histórico alcanzó 3.055.535 registros por conteo. No se desplegó una nueva interfaz en este corte: las capturas que siguen conservan el alcance declarado. [Caso y límites](../respaldos-y-continuidad/continuidad-nas-2026-12-03.md).

## Recuperación y lectura del histórico · 5 de diciembre de 2026

El Control Center pasó **32 comprobaciones técnicas**, con **29/29 servicios** y **9/9 recolectores** observados en el corte integrado. El histórico alcanzó **4.038.319 muestras**. De las 369 métricas catalogadas, 78 correspondían a contenedores temporales de restauración: se conservaron como histórico, no se contaron como nuevos indicadores de producción. [Recuperación integrada y límites](../respaldos-y-continuidad/recuperacion-nas-2026-12-05.md).

## Vista del aplicativo

![Panel general del Jokxer NAS Control Center con indicadores de CPU, RAM y temperatura, gráfica de CPU y centro de alertas.](../../assets/control-center/panel-general.png)

*Captura de la interfaz real, ejecutada en un entorno local con respuestas simuladas. La curva y los valores no son telemetría del NAS.*

| Vista | Qué responde | Qué se comprobó |
|---|---|---|
| Panel general | ¿Qué merece atención ahora? | La interfaz reúne recursos, tendencia de CPU, alertas y hora de consulta. En la demostración se reprodujo la navegación y la carga de los indicadores. |
| Nube privada (Nextcloud) | ¿Responde la nube? ¿Qué puedo revisar sin entrar a administrarla? | La interfaz muestra estado y tiempo de respuesta. La API privada también devolvió el inventario administrativo previsto sin correos, directorios de usuario, contraseñas ni tokens en la respuesta comprobada. |
| Histórico | ¿Hubo un pico o se mantiene en el tiempo? | En la prueba del NAS respondieron las consultas de estado, alertas y serie de CPU. El motor registró siete ciclos en ese corte sin errores de captura, alertas ni mantenimiento. No es una prueba de operación sostenida. |

![Vista de nube privada con estado de Nextcloud, latencia y código de respuesta.](../../assets/control-center/nube-privada.png)

*La segunda captura también usa datos simulados. Ninguna imagen contiene cuentas, rutas ni direcciones del NAS real.*

![Explorador de métricas del Control Center con filtros, período de seis horas y gráfico en intervalos de cinco minutos.](../../assets/control-center/historial-demo.png)

*Explorador real con una sola métrica de demostración. La curva, sus huecos y el recuento de la imagen son simulados; las pruebas del catálogo real se describen abajo.*

## Avance de la fase 850

| Módulo | Qué permite ver | Evidencia y límites |
|---|---|---|
| **Respaldos** | Inventario, retención, horarios y evidencia de protección externa. | La vista distingue estructura, integridad y recepción. Ver una copia inventariada no significa que el panel haya comprobado su huella o restaurado el contenido. |
| **Historial** | Filtrar por categoría, componente e indicador; comparar períodos de 1 h a 30 días. | Catálogo comprobado: **219 métricas en 9 categorías**. El selector admite 30 días, pero no garantiza que existan 30 días de datos. |
| **Hardware** | Diagnóstico de CPU, RAM, SWAP, temperatura, batería y alimentación, con tendencias disponibles. | Integra umbrales solo cuando hay información que los respalda. Un sensor sin lectura no se presenta como avería. |
| **Almacenamiento** | Capacidad de los volúmenes, reserva LVM, diagnóstico SMART, aislamiento y tendencias. | En una consulta de 24 h hubo datos en **36 de 288 ventanas**. El resto no se interpreta como cero. Una lectura SMART favorable tampoco garantiza la salud futura. |
| **Red y conectividad** | Enlace negociado, tráfico observado, interfaces, contadores y tendencias. | Vista integrada en desarrollo. Una tasa de transferencia no es un test de Internet; un contador acumulado distinto de cero no confirma un fallo actual. |
| **Hosting** | Monitorización de sitios, respuesta HTTP y comprobaciones TLS cuando hay datos. | La vista de monitorización funciona en desarrollo. El sitio privado de prueba aún no ha sido sustituido por el Control Center y falta su automonitorización. |

Las **11 vistas iniciales** son Panel general, Hardware, Almacenamiento, Red, Servicios, Docker, Nextcloud, Hosting, Respaldos, Alertas e Historial. Que estén implementadas no equivale a que las ampliaciones de todos los módulos hayan terminado ni a que el sitio esté en producción.

### Cómo se lee el histórico

| Período elegido | Resolución de consulta | Qué debe interpretar el lector |
|---|---|---|
| 1 hora | Mediciones originales | Cada punto representa una lectura, con su calidad. |
| 6 o 24 horas | Ventanas cerradas de 5 minutos | El promedio, mínimo y máximo se muestran si corresponden al tipo de métrica. |
| 7 o 30 días | Ventanas cerradas de 1 hora | El rango es el solicitado; los huecos indican falta de cobertura, no inactividad. |

La compilación local superó ESLint, comprobación de tipos y build de Vite. Todavía queda reducir el tamaño de descarga y comprobar el comportamiento del aplicativo en su entorno privado final.

## Qué problema resuelve

Quiero saber si el NAS funciona, qué requiere atención y cuándo se comprobó. La interfaz debe emplear nombres claros en español con el término técnico entre paréntesis cuando ayude, y explicar qué significa cada indicador, qué riesgo implica y qué conviene revisar. Sin una lectura reciente no se puede concluir que un equipo esté sano ni que esté averiado. Por ejemplo, un disco externo puede estar montado y funcionando aunque su adaptador no entregue datos de salud (SMART); el panel debe mostrar ese diagnóstico como **no evaluado**, no como fallo.

## Evidencia y alcance

| Suite | Comprobaciones superadas | Qué quedó probado |
|---|---:|---|
| Contrato permanente de inventarios | **75** | Se distingue si una fuente está disponible y si su inventario es completo y confiable. Un inventario inválido, incompleto o sin verificar no permite inferir ausencias. Se comprobó la integridad de la base de prueba y que sus referencias permanecieran válidas. |
| Seguimiento adaptativo permanente | **133** | Solo se suma evidencia con mediciones nuevas: no duplicados, datos en caché ni lecturas vencidas. Una interrupción o un salto temporal invalida la continuidad; si el elemento reaparece, se limpia la evidencia acumulada. Se probaron reversión de cambios, aislamiento entre operaciones simultáneas e integridad referencial. |
| Ciclo integrado | **20** | Se probaron once fuentes; se mantuvieron deshabilitadas la certificación y la retirada por inventario vacío. Se conservaron el esquema y sus 41 reglas automáticas (disparadores de la base). |
| Capacidad del ciclo integrado | **19** | Se persistieron 2.000 identidades sintéticas y se ejecutaron seis ciclos. El más lento tardó 191 ms; se observaron 23,35 MiB de memoria pico del proceso y 772 KiB de almacenamiento final de prueba. La retirada permaneció deshabilitada. |

Los escenarios de seguimiento cubrieron categorías de sistema, red, hardware, servicios, almacenamiento, Nextcloud, hosting, Docker, salud de discos, volúmenes lógicos y respaldos. Las suites se ejecutaron por separado en un laboratorio temporal; **los recuentos no se suman como cobertura única, no equivalen a sensores activos y no miden disponibilidad del NAS**. Una ejecución inicial se detuvo al usar una medición de prueba vencida; la ejecución final completó la suite e incluyó el rechazo de lecturas caducadas entre los casos válidos.

### Prueba de historiales representativos

Otra suite, de **18 comprobaciones**, ensayó con 219 identidades sintéticas, 78 reglas de clasificación y cinco clases de métricas. Las 21.420 mediciones quedaron representadas en 2.628 resúmenes de cinco minutos y luego en 219 resúmenes horarios, preservando el conteo de muestras por clase. La ejecución final superó el problema de presupuesto del ensayo anterior para esa carga modelada y registró una memoria pico de 33,56 MiB. No fue una prueba de producción ni una garantía para otros volúmenes.

Los números de capacidad del ciclo integrado corresponden a seis ciclos sobre datos sintéticos; no son un compromiso de rendimiento, un límite recomendado ni una proyección de almacenamiento real.

Estas pruebas se hicieron antes de la validación de la API y no demuestran operación sostenida ni permiten tratar como telemetría real todo el histórico disponible. Nextcloud, el hosting y los respaldos existentes se validan por separado y no dependen de este panel.

## Primera versión visible

La interfaz disponible en desarrollo usa React, TypeScript y Vite; presenta un menú lateral por áreas, tarjetas de estado y una gráfica de CPU con Recharts. Consulta una API FastAPI de solo lectura; en el NAS se observó el motor SQLite en ejecución durante una comprobación puntual. La monitorización de alojamiento y el despliegue del panel son hitos separados: el sitio de prueba sigue presente.

**Siguiente hito:** servir la interfaz por HTTPS desde la red privada autorizada, comprobar que la API y el frontend no respondan desde Internet y cotejar estados normales, fallos confirmados y datos no evaluados. Después, activar y verificar la automonitorización del frontend y backend, probar el respaldo y la reversión del aplicativo y validar operación sostenida. El inventario de copias ya se muestra, pero no sustituye la prueba de integridad y recepción externa. El portal externo y las copias del NAS se validan por separado.

No se publican endpoints privados, configuraciones internas ni registros sin depurar.

## Despliegue y operación real

Las pruebas y capturas anteriores describen el desarrollo. Para el despliegue, el fallo de arranque, el histórico SMART y la prueba de recuperación del backend, consulta el [corte del 30 de noviembre](../respaldos-y-continuidad/continuidad-nas-2026-11-30.md).

## File Transfer integrado · 8 de diciembre de 2026

Se añadió la supervisión de File Transfer sin trasladar la administración de SFTPGo al panel. La última comprobación del corte mostró **9/9 colectores disponibles** y el servicio operativo. La interfaz volvió a la presentación de unidades común del Control Center; la telemetría siguió disponible. [Pruebas y pendientes](../respaldos-y-continuidad/file-transfer-respaldo-y-telemetria.md). El histórico específico de File Transfer no está validado en ese corte.
