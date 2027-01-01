<div align="center">

<h1 align="center"><img src="assets/readme-banners/homelab-publico.svg" alt="Jokxer HomeLab · Laboratorio tecnológico en casa" width="100%"></h1>

### NAS, nube privada y recuperación de datos

Nube privada recuperable y un centro de control para entender qué funciona, qué requiere atención y cuándo se midió.

![Sistema: Debian 13](https://img.shields.io/badge/Sistema-Debian%2013-1E3A5F?style=for-the-badge)
![Restauración: Incremental validada](https://img.shields.io/badge/Restauraci%C3%B3n-Incremental%20validada-176754?style=for-the-badge)
![Imágenes Docker: 3 protegidas](https://img.shields.io/badge/Docker-3%20im%C3%A1genes%20protegidas-176754?style=for-the-badge)
![Automatización: Programada](https://img.shields.io/badge/Automatizaci%C3%B3n-Programada-94520B?style=for-the-badge)

[📊 Aplicativo](docs/control-center/control-center.md#vista-del-aplicativo) · [✅ Resultados](#resultados-verificables) · [🧰 Infraestructura](docs/infraestructura/infraestructura.md) · [💾 Respaldos](docs/respaldos-y-continuidad/resultados-de-respaldo.md) · [🌐 Hosting](docs/infraestructura/hosting-web.md) · [Recuperación](docs/respaldos-y-continuidad/recuperacion-nas-2026-12-05.md) · [File Transfer](docs/infraestructura/jokxer-file-transfer.md) · [🗺️ Plan Maestro](PLAN-MAESTRO.md) · [🎓 En palabras simples](docs/EN-PALABRAS-SIMPLES.md)

</div>

**Vitrina pública · infraestructura** · [Mapa de proyectos Jokxer](https://github.com/jokxer8/jokxer8/blob/main/docs/MAPA-DE-PROYECTOS.md) · [Aplicaciones y evidencias](docs/aplicaciones/README.md) · [Demo](demos/control-center/README.md)

**Encuentra lo que buscas:** [Índice por tema](docs/README.md) · [Control Center](docs/control-center/README.md) · [Infraestructura y servicios](docs/infraestructura/README.md) · [Respaldos y continuidad](docs/respaldos-y-continuidad/README.md) · [Diseño e interfaces](docs/diseno/README.md)

## Aplicaciones · vitrina permanente

**[Ver las miniaturas, cambios y evidencias de cada aplicación](docs/aplicaciones/README.md).** Las siete aplicaciones de HomeLab se encuentran en una sola entrada, con sus aportes propios y vínculos a las pruebas.

## Empieza por aquí

- [Probar la demo del Control Center](demos/control-center/README.md): distingue tres estados con datos ficticios, sin acceder al NAS.
- [Consultar pruebas y alcance](#resultados-verificables): qué se comprobó y qué sigue abierto.
- [Ver las ocho identidades](docs/diseno/identidades-jokxer.md): interfaces, capturas e identidad visual.

## Estado actual · 1 de enero de 2027

**Cierre de integración local:** [Document Center y Control Center · 1 de enero](docs/infraestructura/bitacora-integracion-2027-01-01.md). Document Center ya opera para uso personal, con primera copia cifrada comprobada y supervisión integrada; 685 métricas, 12 nuevas reglas y 6/6 vistas de Control Center revisadas. Ciclos, recuperación funcional integral y acceso externo pendientes. Vision es el siguiente frente, no iniciado.

**Recuperación local confirmada:** [caso de continuidad del 1 de enero](docs/infraestructura/bitacora-nas-2027-01-01.md). Tres reservas, seis montajes de solo lectura, 18/18 DNS, diez respuestas HTTPS y diez confirmaciones funcionales, 14 copias existentes revalidadas y dos vías de juego comprobadas. Acceso externo y restauración integral siguen pendientes.

| Frente | Resultado comprobado |
|---|---|
| [Jokxer Media Center](docs/infraestructura/bitacora-nas-2026-12-29.md) | Reproducción real detectada y nueva vista de supervisión; revisión visual de escritorio 12/12. |
| [Jokxer Document Center](docs/aplicaciones/README.md#document-center) | Integración local completada, copia cifrada inicial verificable; restauración funcional y ciclo programado pendientes. |
| [Red y acceso privado](docs/respaldos-y-continuidad/acceso-privado-2026-12-29.md) | 18/18 consultas DNS, retorno Ethernet/SSH y cero unidades fallidas en ambos servidores. Nueva prueba externa por servicio pendiente. |
| [Database Center](docs/infraestructura/jokxer-database-center.md) y [DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | 26 generaciones por destino; restauraciones lógicas aisladas, ciclo v3 y arranque integral CloudBeaver pendientes. DNS 18/18 local; acceso externo pendiente. |
| [Continuidad](docs/infraestructura/bitacora-nas-2026-12-29.md) | Fuentes y personalizaciones versionadas de forma privada; recuperación integral pendiente. |

Consulta el [corte profesional completo](docs/infraestructura/bitacora-nas-2026-12-29.md). Cada prueba está acotada al entorno y fecha en que se realizó.

## Nuevo rumbo · ecosistema Jokxer HomeLab

**13 frentes de desarrollo aprobados el 29 de diciembre.** La meta es integrar infraestructura, seguridad, multimedia, desarrollo propio y dispositivos existentes en un ecosistema que pueda supervisarse desde el iPhone 13 mini. No se trata de añadir servicios sin propósito ni duplicar alertas.

**Integración local concluida:** Document Center → **Siguiente (no iniciado):** Vision → Cipher → Game Library → PhoneBox → Pulse → Observer → supervisión independiente y notificaciones → Companion → integración móvil → consolidación integral.

[Ver la secuencia completa, estados y criterios](PLAN-MAESTRO.md#secuencia-vigente-de-desarrollo). Las demás fases y la recuperación R.16 permanecen abiertas según su evidencia.

## Corte histórico · 18 de diciembre de 2026

| Frente | Estado y siguiente paso |
|---|---|
| [Jokxer Media Center](docs/infraestructura/bitacora-nas-2026-12-18.md#qué-entregué) | Vista de solo lectura desplegada y verificada en escritorio; telemetría cada cinco minutos. Próximo: comprobar una reproducción en curso y después la lectura de datos degradados. |
| [Jokxer Database Center](docs/infraestructura/jokxer-database-center.md) | Pantalla validada con telemetría real de los tres servicios. Sigue pendiente la restauración de CloudBeaver. |
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Integración de lectura previa conservada. Siguen pendientes la revisión móvil y la prueba desde otra red física. |
| [Arranque y continuidad](docs/infraestructura/bitacora-nas-2026-12-18.md) | Ethernet como conexión automática del NAS; enlaces privados y servicios comprobados. Tres incidencias de respaldo por revisar. R.16 sigue abierta. |

**Pausa histórica del 18 dic.:** último paso completado en ese momento **1.45**; se retoma por **1.46**, validación de reproducción activa. [Evidencia y próximos pasos](docs/infraestructura/bitacora-nas-2026-12-18.md).

## Corte histórico · 15 de diciembre de 2026

| Frente | Estado y siguiente paso |
|---|---|
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Paso 9.1.70 completado: vista de lectura en Control Center, telemetría 2/2 y 10/10 reglas normales en el corte. Encabezado aprobado en escritorio. Pendientes: móvil y acceso externo. |
| [Jokxer Media Center](docs/infraestructura/bitacora-nas-2026-12-15.md) | Validación musical aprobada: 146 canciones, diez álbumes y reproducción comprobada en una muestra. Pendiente: monitorización de solo lectura en Control Center; portadas y metadatos pospuestos. |
| [Continuidad](docs/respaldos-y-continuidad/README.md) | R.16 sigue abierta. Se conservan respaldos y protecciones; no se certifican restauraciones nuevas. |

[Bitácora del 15 de diciembre](docs/infraestructura/bitacora-nas-2026-12-15.md) · [Corte previo del 14 de diciembre](docs/infraestructura/bitacora-nas-2026-12-14.md)

## El proyecto

Convertí una laptop reutilizada con Debian en un NAS doméstico con nube privada, contenedores, acceso remoto privado y copias recuperables. Después construí un panel para consultar el estado del sistema en un solo lugar y saber cuándo falta evidencia antes de actuar.

| Frente | Estado comprobado | Qué falta |
|---|---|---|
| **NAS y nube privada** | Nextcloud y Docker operativos por LAN al corte; acceso remoto Windows comprobado en ensayo controlado. | Cerrar prueba de acceso remoto manual desde fuera de casa y revisar permisos de clientes SMB/NFS. |
| **Respaldos** | Nextcloud restaurado en aislamiento; Hosting recibido con SHA-256 coincidente; backend restaurado con 9/9 rutas HTTP. | Observar los ciclos externos semanales y ensayar la reconstrucción desde un equipo vacío. |
| **Control Center** | HTTPS privado, diagnóstico SMART y eléctrico ampliado, retorno tras reinicio de Debian comprobado. | Completar la adaptación de respaldos y validar el próximo ciclo por horario. |
| **Hosting** | Primera portada pública recuperada; el panel reemplazó el sitio privado de prueba. | Probar la infraestructura original y la apariencia en navegador; el ensayo aislado sirvió dos proyectos. |

## Control Center

El panel se sirve desde Debian, sin depender del entorno de desarrollo. El [corte anterior](docs/respaldos-y-continuidad/continuidad-nas-2026-11-30.md) explica la recuperación de tres servicios. La [actualización de diciembre](docs/respaldos-y-continuidad/continuidad-nas-2026-12-01.md#qué-cambió-en-el-aplicativo) añade diagnóstico de almacenamiento, protección eléctrica, resiliencia web e inventario de servicios.

[![Panel general real del NAS Control Center con el emblema V2, el menú de supervisión y las tarjetas de disponibilidad](assets/control-center/panel-general-v2-2026-12-07.png)](assets/control-center/panel-general-v2-2026-12-07.png)

*Captura real del 7 de diciembre de 2026. Muestra el panel conectado al servicio de datos del NAS, en modo de solo lectura; los indicadores corresponden a ese momento.* [Ver la evolución del aplicativo](docs/control-center/control-center.md#identidad-visual-v2--7-de-diciembre-de-2026).

## Resultados verificables

**Verificación de copias · 1 de diciembre de 2026.** Backend: 11/11 archivos, con SSD, USB y Windows correlacionados. Hosting: recepción verificada y 7/7 archivos web localizados. [Ver pruebas, incidentes y límites](docs/respaldos-y-continuidad/continuidad-nas-2026-12-01.md).

**Operación y recuperación · 26 y 27 de noviembre de 2026.** El primer respaldo diario de Nextcloud tras los ajustes se ejecutó automáticamente. En hosting, verifiqué una recuperación de muestra, una copia independiente recibida en Windows y la salida HTTPS de la primera portada de terceros. [Ver portada provisional](https://mukiensang.com/).

| Hito | Resultado comprobado | Alcance |
|---|---|---|
| Recuperación desde copia independiente | **142 archivos en 24 carpetas**, sin errores de escaneo; descarga, escritura y eliminación autenticadas | Entorno aislado y archivo de control; no se verificó cada archivo individualmente |
| Protección de dependencias Docker | **3 de 3 imágenes** respaldadas e importadas; **36 de 36 capas únicas** verificadas con SHA-256 | Importación en el host existente, no recuperación desde cero |
| Respaldo programado | Primer respaldo diario de Nextcloud validado tras los ajustes; tarea de Windows ensayada de forma asistida | En hosting se observó el disparo del 27/11 y se reportó éxito, sin revalidar integridad; siguen pendientes las exportaciones semanales |

[Ver las pruebas de respaldo y sus límites](docs/respaldos-y-continuidad/resultados-de-respaldo.md). Para el ensayo funcional de referencia, consulta el [caso de noviembre](docs/respaldos-y-continuidad/continuidad-nas-2026-11-30.md).

## Resultados de recuperación a simple vista

![Restauración aislada: 142 archivos en 24 carpetas escaneados sin errores. Archivo de control: descarga, escritura y eliminación. Docker: tres imágenes importadas y 36 capas verificadas.](./assets/diagramas/evidencia-de-recuperacion.svg)

El escaneo no comprueba el contenido de cada archivo; la lectura y escritura usaron archivos de control. La importación de imágenes se hizo en el host existente, no en un equipo vacío.

[Método y límites de las pruebas](docs/respaldos-y-continuidad/resultados-de-respaldo.md#qué-se-comprobó)

## Infraestructura desplegada

Debian concentra almacenamiento, Nextcloud, Docker, respaldos y hosting ligero. AnduinOS ofrece DNS secundario y aloja el motor multimedia Jellyfin; juegos, virtualización e IA conservan su alcance planificado, sin asumir su validación completa. [Ver arquitectura, servicios y decisiones](docs/infraestructura/infraestructura.md#infraestructura-desplegada).

## Catálogo de servicios

[Consultar las 25 iniciativas y su estado](docs/infraestructura/infraestructura.md#catálogo-de-servicios). Se distingue entre servicio en operación, piloto y trabajo planificado.

## Avances que ya se realizaron

[Consultar los hitos de instalación, sincronización, recuperación y hosting](docs/infraestructura/infraestructura.md#avances-que-ya-se-realizaron).

## Cómo verifico los respaldos

![Flujo de respaldo y verificación de Nextcloud y Docker](assets/flujo-verificacion-respaldos.svg)

1. **Debian:** genera las copias internas y aplica la retención.
2. **Exportación:** al regenerar la misma instantánea en la prueba, el archivo conservó su SHA-256.
3. **Windows:** recibe la copia con autenticación asistida, verifica su integridad y aplica la retención.

**Pruebas por separado:** la restauración de datos se hizo en un entorno aislado con una copia anterior. Las tres imágenes Docker se importaron en el host existente y se verificaron 36 capas. [Ver resultados y límites](docs/respaldos-y-continuidad/resultados-de-respaldo.md).

## Decisiones de seguridad y estabilidad

[Ver las decisiones y límites de publicación](docs/infraestructura/infraestructura.md#decisiones-de-seguridad-y-estabilidad). El panel y Nextcloud son privados; la publicación externa de la portada provisional del portal es independiente.

## Siguiente etapa

- **Continuidad de red:** [dependencias locales revalidadas](docs/infraestructura/bitacora-nas-2027-01-01.md); persisten comprobaciones externas y de restauración.

- **Document Center:** integración local concluida; [protección cifrada comprobada](docs/respaldos-y-continuidad/proteccion-centros-2027-01-01.md). Restan ciclos naturales, integridad periódica, restauración funcional y acceso externo. Vision es el siguiente frente y no se ha iniciado. Uso por terceros requiere comprobaciones adicionales.
- **Acceso privado:** [verificación por servicio desde una conexión realmente externa](docs/respaldos-y-continuidad/acceso-privado-2026-12-29.md), sin ampliar exposición.
- **Continuidad:** registrar disparos, integridad, recepción y restauración por separado. R.16 permanece abierta. El orden del Plan Maestro se conserva.

## Documentación y alcance

[Plan Maestro](PLAN-MAESTRO.md) · [Caso del portal](https://github.com/jokxer8/Portal-Mukien-Sang-Ben-Overview) · [Perfil de Jokxer8](https://github.com/jokxer8#homelab-y-nas). No se publican rutas, direcciones, registros internos ni secretos.

## Historial de cortes

Estos registros conservan el estado de cada fecha. Para decidir el próximo paso, usa primero el corte más reciente de esta portada y el Plan Maestro.

### Corte histórico · 12 de diciembre de 2026

| Frente | Qué avanzó |
|---|---|
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Los dos motores siguen operativos. El panel propio muestra telemetría autenticada de ambos equipos en nueve módulos; la interfaz definitiva todavía no está desplegada. |
| [Recuperación DNS](docs/respaldos-y-continuidad/README.md) | Cuatro paquetes protegidos; restauración funcional del primario en laboratorio. En el secundario se comprobó la estructura, no el arranque desde su copia. |
| [Alojamiento web](docs/infraestructura/hosting-web.md) | La portada de la Dra. Mu-Kien Sang Ben migró a [mukiensang.com](https://mukiensang.com/), estrenó la identidad MKS y ya se supervisa por su dominio oficial. |
| [File Transfer](docs/infraestructura/jokxer-file-transfer.md#alta-de-colaboradores--12-de-diciembre-de-2026) | Alta de un colaborador en el grupo de consulta y descarga ya validado; no se ha comprobado el primer acceso de esa cuenta. |

**Siguiente hito:** concluir la validación administrativa de DNS Shield; la escritura sigue deshabilitada. Quedan la revisión móvil, el despliegue definitivo, la integración con Control Center y la prueba de Split DNS desde otra red física. **R.16 continúa abierta** y los respaldos existentes siguen activos.

[Plan Maestro](PLAN-MAESTRO.md) · [Diseño y resultados del panel](docs/infraestructura/jokxer-dns-shield.md#de-dos-motores-dns-a-un-panel-propio) · [Energía y administración local](docs/infraestructura/energia-dos-equipos-2026-12-10.md)

### Corte histórico · 10 de diciembre de 2026

**Jokxer DNS Shield opera en la red doméstica.** Debian NAS funciona como DNS primario y AnduinOS como secundario. Al detener solo el DNS del NAS, el secundario respondió por UDP y TCP y mantuvo el bloqueo de prueba. Se restauró el primario y se validó la distribución automática por DHCP. La prueba no mide qué tarda cada dispositivo en cambiar de servidor.

**Ambos equipos siguen prestando servicio con la tapa cerrada.** La retroiluminación se apagó en las pruebas y recuperó el brillo al abrir la tapa, según telemetría. El ajuste no es una medición del ahorro eléctrico ni una prueba tras reinicio.

**Punto de reanudación en ese corte: 9.1.58.** Quedan la compatibilidad con más aplicaciones, excepciones, sincronización de políticas, portal privado, identidad visual, integración con Control Center y respaldo probado. La recuperación general R.16 se sigue verificando por separado.

[DNS Shield: pruebas y pendientes](docs/infraestructura/jokxer-dns-shield.md) · [Energía y administración local](docs/infraestructura/energia-dos-equipos-2026-12-10.md) · [Plan Maestro](PLAN-MAESTRO.md)

### Corte histórico · 9 de diciembre de 2026

Se recuperó el acceso por red local a Database Center y Jokxer Cloud. Los **cinco portales privados** respondieron por HTTPS desde Windows tras retirar la redirección y los accesos temporales. En casa se usa red local directa; fuera, Tailscale se activa manualmente. La ruta por Tailscale se verificó antes de la limpieza, no desde otra red física después de ella.

**Database Center:** PostgreSQL y MariaDB se restauraron por separado en un entorno aislado. Se observó un respaldo automático y la vista de bases de datos se integró en Control Center. Quedan pendientes la restauración de CloudBeaver y la validación específica de la pantalla. **File Transfer:** KeepAlive V2 pasó su comprobación inicial; la duración de la sesión sigue en observación.

**Punto al cerrar esa jornada:** inspeccionar el DNS antes de iniciar DNS Shield (9.1.1). El estado actual aparece al comienzo.

[Cierre de conectividad](docs/respaldos-y-continuidad/conectividad-nas-2026-12-09.md) · [Pruebas de Database Center](docs/infraestructura/jokxer-database-center.md) · [Plan Maestro](PLAN-MAESTRO.md)

### Corte histórico · 8 de diciembre de 2026

![Resumen del avance de File Transfer, Jokxer Cloud y Database Center, con su próxima comprobación](assets/diagramas/avance-homelab-2026-12-08.svg)

| Servicio | Avance comprobado | Qué falta |
|---|---|---|
| [Jokxer File Transfer](docs/respaldos-y-continuidad/file-transfer-respaldo-y-telemetria.md) | Respaldo de infraestructura verificado en dos ubicaciones e integración de solo lectura en Control Center. 9/9 colectores disponibles en el corte. | Observar los primeros ciclos naturales, completar la integridad progresiva y validar una copia independiente del contenido masivo. Retención efectiva y purga deshabilitadas. |
| [Jokxer Cloud](docs/infraestructura/jokxer-cloud.md) | Nextcloud operativo con UI v2.3 y recursos propios incorporados al mecanismo de copia. | Confirmar el contenido de la primera copia programada con los nuevos recursos y revisar los últimos cambios visuales. |
| [Jokxer Database Center](docs/infraestructura/jokxer-database-center.md) | PostgreSQL y MariaDB conectados desde CloudBeaver; acceso Crimson Graphite v1.1 aprobado. | Verificar persistencia de conexión, recuperación de los motores, integración con el panel y consolidación del paquete gráfico. |

[Línea gráfica y decisiones de diseño](docs/diseno/linea-visual-homelab.md) · [Plan Maestro](PLAN-MAESTRO.md). Estos avances no cierran el plan de recuperación general R.16.

### Nuevo enfoque · Control Center como núcleo de supervisión

[![Arquitectura conceptual de Control Center y los servicios del HomeLab](assets/diagramas/control-center-arquitectura-conceptual.svg)](docs/control-center/enfoque-control-center.md)

**Nuevo enfoque:** Control Center será la aplicación principal de desarrollo propio. Integrará estados, alertas y evidencia de servicios independientes mediante API y colectores, sin reemplazar sus interfaces ni ampliar los permisos del panel. [Ver la decisión, los servicios en uso y la hoja de ruta](docs/control-center/enfoque-control-center.md).

### Identidad visual y transferencia · 7 de diciembre de 2026

[Ver la galería actual: ocho aplicaciones, ocho identidades](docs/diseno/identidades-jokxer.md).

El [Control Center](docs/control-center/control-center.md#identidad-visual-v2--7-de-diciembre-de-2026) adoptó la J con servidores en dorado. [File Transfer](docs/infraestructura/jokxer-file-transfer.md) distingue tres portales por color y ya comprobó una descarga autenticada externa de **512 MiB**. El enlace sin sesión solo quedó verificado hasta el inicio de la descarga. [Retoma la evolución de Jokxer.dev](https://github.com/jokxer8/Jokxer-Portfolio-Showcase/blob/main/docs/sitio-web.md).

### Corte anterior · 5 de diciembre de 2026

**Recuperé tres sistemas en aislamiento:** Control Center, Hosting y Nextcloud. La evaluación integrada pasó **27/27 comprobaciones**; **15/16 fases** cerradas, con R.16 aún abierta. En paralelo, [Jokxer File Transfer](docs/infraestructura/jokxer-file-transfer.md) reservó **2 TB** para una biblioteca única y mostró su página de acceso HTTPS. La descarga externa y los permisos desde Internet aún no están certificados.

[Resultados, dificultades y límites de la recuperación](docs/respaldos-y-continuidad/recuperacion-nas-2026-12-05.md)

### Corte anterior · 4 de diciembre de 2026

**Red local comprobada, acceso remoto manual en Windows y producción protegida.** El panel privado respondió por HTTPS en LAN. Se auditaron **29 scripts y 5 tareas** y se prepararon **8 adaptaciones** para el respaldo de Windows. El despliegue se detuvo preventivamente y quedaron **8/8 originales intactos**. La recuperación va por **14 de 16 fases**, no el ecosistema completo.

[Qué probé, por qué se detuvo el cambio y qué falta](docs/respaldos-y-continuidad/continuidad-nas-2026-12-04.md)

### Corte anterior · 3 de diciembre de 2026

**El NAS recuperó sus servicios tras un reinicio controlado.** La prueba posterior de recuperación eléctrica comprobó **9/9 servicios principales**. Windows recibió **dos respaldos pendientes** por LAN y se cotejaron **7/7 generaciones** del Control Center en tres medios. El apagado preventivo funcionó en un corte controlado; el encendido RTC solo quedó comprobado con alimentación externa. El cliente VPN de Windows sigue pendiente.

[Qué falló, qué se corrigió y qué falta probar](docs/respaldos-y-continuidad/continuidad-nas-2026-12-03.md)
