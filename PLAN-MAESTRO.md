# Plan Maestro público · Jokxer HomeLab

[Vista visual: Resultados de recuperación a simple vista](README.md#resultados-de-recuperación-a-simple-vista)

[Inicio](README.md) · [Infraestructura](docs/infraestructura/infraestructura.md) · [Resultados de respaldo](docs/respaldos-y-continuidad/resultados-de-respaldo.md) · [Hosting](docs/infraestructura/hosting-web.md) · [Control Center](docs/control-center/control-center.md) · [En palabras simples](docs/EN-PALABRAS-SIMPLES.md)

## Propósito y alcance

Reutilizar equipos para aprender a operar una nube privada, recuperar datos y alojar proyectos web pequeños. Debian atiende almacenamiento y servicios ligeros; otro equipo con AnduinOS se reserva para juegos, virtualización, IA local y multimedia intensiva. La documentación pública explica el método sin exponer accesos ni configuraciones privadas.

## Actualización aprobada · 29 de diciembre de 2026

El objetivo final evoluciona de una nube privada con servicios de infraestructura a **un ecosistema tecnológico personal, seguro, integrado, recuperable y aprovechable desde dispositivos móviles**. Control Center permanece como núcleo de supervisión propio; los servicios especializados mantienen sus motores, sus interfaces y sus permisos. La última entrega funcional de integración será utilizar el iPhone 13 mini como centro de mando; después se hará la consolidación integral. No se da por desarrollado lo que solo está planificado.

### Secuencia vigente de desarrollo

| Orden | Servicio / frente | Estado actual | Entrega o pendiente |
|---:|---|---|---|
| 01 | Jokxer DNS Shield | Implementado; integración de lectura y redundancia local probadas | Revisión móvil, restauración secundaria y acceso externo pendientes. |
| 02 | Jokxer Media Center | Implementado; reproducción y panel local verificados | Acceso externo, recuperación y mejoras finales de catálogo pendientes. |
| 03 | Jokxer Document Center | Implementado e integrado localmente; uso personal validado | Copia inicial de infraestructura cifrada verificada; ciclos naturales, restauración funcional y acceso externo pendientes. |
| 04 | Jokxer Vision | Próximo, no iniciado | Inventariar cámaras; compatibilidad, emisión en tiempo real, grabación, consulta y retención, sin compras. |
| 05 | Jokxer Cipher | Planificado; nombre de trabajo | Gestor cifrado personal, generación de claves, 2FA y recuperación; tecnología por evaluar. |
| 06 | Jokxer Game Library | Planificado | Catálogo, organización, metadatos y descarga privada; distinto de servidores de juego. |
| 07 | PhoneBox | Planificado | Panel táctil auxiliar y accesos rápidos desde un dispositivo existente. |
| 08 | Jokxer Pulse | Planificado | Disponibilidad observada desde otro equipo, sin confundir con prueba externa. |
| 09 | Jokxer Observer | Planificado | Vigilar cambios en páginas web autorizadas; no es el servicio de cámaras. |
| 10 | Supervisión independiente y notificaciones | Planificado; revisar Sentinel | Evitar duplicación del panel; señales de tareas ausentes, alertas fuera del panel y mecanismo independiente. |
| 11 | Jokxer Companion | Planificado; nombre de trabajo | Mascota virtual original, jugable y moderna, integración opcional de solo lectura. |
| 12 | Ecosistema móvil Jokxer | Planificado | Integración de las aplicaciones y dispositivos, iPhone como centro de mando principal. |
| 13 | Consolidación integral | Fase final | Verificar, respaldar, optimizar, armonizar identidad y documentar; [optimización de navegación del Control Center](#optimización-final-de-navegación-del-control-center). |

La lista de 13 frentes sustituye **solo** el orden de expansión acordado el 9 de diciembre. No renumera pasos técnicos anteriores ni elimina las fases de servidores de videojuegos, virtualización, IA local, recuperación R.16 o almacenamiento. El cierre de la etapa 03 precede al inicio de Vision. No iniciar otras aplicaciones en paralelo ni convertir los elementos pendientes en servicios operativos. Los nombres Cipher y Companion son provisionales y cada tecnología se decidirá al comenzar su frente.

### Eje transversal y criterios de cierre

- Infraestructura propia y existente; inversión adicional RD$0. No modificar almacenamiento físico ni adquirir equipos, licencias o suscripciones.
- Acceso privado autorizado por LAN en casa y Tailscale fuera; configuración y prueba externa real por servicio y cliente, sin confundir una respuesta local con una externa. Los servicios públicos para visitantes mantienen su política separada.
- Seguridad, privilegio mínimo, protección de secretos, copias independientes recuperables y verificación funcional representativa antes de ampliar el uso.
- Identidad visual Jokxer, software abierto/modificable cuando corresponda, licencias y atribución respetadas; aportes propios comprobables, no solo instalaciones.
- Completar primero la implementación de las funcionalidades indispensables; optimizar estética, rendimiento, integración global y mantenimiento en la consolidación. No repetir pruebas sin un hallazgo o cambio que lo justifique. Registrar resultados, dificultades, soluciones y pendientes en GitHub.
- Mantener el selector de equipos, históricos separados y orden visual definitivo del menú para consolidación; sin cambiar IDs, rutas, permisos o configuraciones fuera de las decisiones autorizadas.

### Optimización final de navegación del Control Center

**Actividad aprobada el 1 de enero de 2027, únicamente en el frente 13 de consolidación integral.** Comenzará después de implementar todos los servicios previstos. No sustituye ninguna fase ni se ejecuta ahora. El objetivo es reducir el desplazamiento vertical de los módulos extensos mediante pestañas horizontales internas, manteniendo menú lateral, identidad visual, funcionalidad, alertas críticas visibles, acceso a toda la información y evitando duplicaciones. Adaptar a escritorio, teléfono y tabletas; evaluar rendimiento, accesibilidad, pruebas funcionales, visuales y de usabilidad; inversión adicional cero.

| Módulo | Pestañas preliminares |
|---|---|
| Panel general | Resumen · Infraestructura · Protección · Recursos |
| Hardware | Resumen · Procesador · Memoria · Temperaturas · Energía |
| Almacenamiento | Resumen · Discos · Volúmenes · SMART |
| Red | Resumen · Interfaces · Conectividad · Seguridad |
| Docker | Resumen · Contenedores · Recursos · Redes |
| Respaldos | Resumen · Integridad · Automatización · Recuperación · Inventario |
| Alertas | Resumen · Activas · Inventario · Diagnóstico |
| Historial | Explorador · Tendencias · Calidad · Motor histórico |
| Database Center | Resumen · Motores · Recursos · Almacenamiento · Respaldos · Seguridad |
| Document Center | Resumen · Servicios · Almacenamiento · Respaldos · Seguridad |
| Media Center | Resumen · Biblioteca · Recursos · Disponibilidad |
| Vision | Resumen · Cámaras · Grabaciones · Almacenamiento · Seguridad |

Esta distribución es preliminar y se adaptará al conjunto definitivo de módulos sin perder contenido ni cambiar sus permisos. La documentación de cada entrega distinguirá prototipo, implementación y pruebas efectivas. No se autoriza desarrollar las pestañas en esta fase.

### Estado actual y próximo paso

- **Document Center:** [integración local completada el 1 de enero](docs/infraestructura/bitacora-integracion-2027-01-01.md); primera copia cifrada de infraestructura verificada, módulo 16 y supervisión integrados. Ciclos automáticos, integridad periódica, restauración funcional y acceso Tailscale externo pendientes. Vision es el siguiente frente, no iniciado.
- **Media y DNS:** [corte operativo](docs/infraestructura/bitacora-nas-2026-12-29.md); mantener pruebas externas, móvil y recuperación pendientes. No repetir la reproducción activa ni los resultados LAN ya comprobados.
- **Continuidad:** R.16, recuperación externa vigente, revisión de respaldos y otros pendientes transversales permanecen abiertos. No se cambia el SSD/LVM ni se amplía exposición.

### Experiencia final prevista

- **Centro de mando móvil:** supervisar estados y alertas, documentos, archivos, multimedia y cámaras desde interfaces autorizadas; la gestión sensible conserva autenticación y permisos propios.
- **Cámaras:** acceso privado, grabación y consulta bajo control propio, sujeto a compatibilidad de dispositivos.
- **Identidad digital:** gestión personal de credenciales, claves robustas, autenticación de dos factores y recuperación segura. No se desarrollarán algoritmos criptográficos propios.
- **Integración creativa:** una mascota original con cuidado, evolución, minijuegos y personalización, sincronización e integración de lectura opcionales. No tendrá privilegios administrativos ni reemplazará las alertas técnicas.
- **Dispositivos existentes:** móvil principal, panel táctil auxiliar y tabletas para consulta, multimedia y vista de cámaras según compatibilidad; conservar las funciones y bibliotecas personales existentes. No obligar a dispositivos antiguos a ejecutar aplicaciones incompatibles.

La supervisión independiente complementará, no duplicará, Control Center. Se evaluarán las alternativas antes de elegir productos; estas capacidades son objetivos del Plan Maestro, no implementaciones ni promesas de disponibilidad.

## Corte histórico · 18 de diciembre de 2026

| Frente | Estado y siguiente paso |
|---|---|
| [Jokxer Media Center](docs/infraestructura/bitacora-nas-2026-12-18.md#qué-entregué) | Vista de solo lectura desplegada y verificada en escritorio; telemetría cada cinco minutos. Próximo: comprobar una reproducción en curso y después la lectura de datos degradados. |
| [Jokxer Database Center](docs/infraestructura/jokxer-database-center.md) | Pantalla validada con telemetría real de los tres servicios. Sigue pendiente la restauración de CloudBeaver. |
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Integración de lectura previa conservada. Siguen pendientes la revisión móvil y la prueba desde otra red física. |
| [Arranque y continuidad](docs/infraestructura/bitacora-nas-2026-12-18.md) | Ethernet como conexión automática del NAS; enlaces privados y servicios comprobados. Tres incidencias de respaldo por revisar. R.16 sigue abierta. |

**Pausa histórica en ese corte:** último paso completado **1.45**; se retoma por **1.46**, validación de reproducción activa. [Evidencia y próximos pasos](docs/infraestructura/bitacora-nas-2026-12-18.md).

## Corte histórico · 15 de diciembre de 2026

| Frente | Estado y siguiente paso |
|---|---|
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Paso 9.1.70 completado: vista de lectura en Control Center, telemetría 2/2 y 10/10 reglas normales en el corte. Encabezado aprobado en escritorio. Pendientes: móvil y acceso externo. |
| [Jokxer Media Center](docs/infraestructura/bitacora-nas-2026-12-15.md) | Validación musical aprobada: 146 canciones, diez álbumes y reproducción comprobada en una muestra. Pendiente: monitorización de solo lectura en Control Center; portadas y metadatos pospuestos. |
| [Continuidad](docs/respaldos-y-continuidad/README.md) | R.16 sigue abierta. Se conservan respaldos y protecciones; no se certifican restauraciones nuevas. |

[Bitácora del 15 de diciembre](docs/infraestructura/bitacora-nas-2026-12-15.md) · [Corte previo del 14 de diciembre](docs/infraestructura/bitacora-nas-2026-12-14.md)

## Corte histórico · 12 de diciembre de 2026

| Frente | Comprobado | Qué falta |
|---|---|---|
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Dos motores operativos, portal privado del motor validado y panel propio con nueve módulos. | Concluir validación del motor en modo de solo lectura. Luego, controles administrativos, proxy, despliegue definitivo e integración con Control Center. |
| [Hosting](docs/infraestructura/hosting-web.md) | Dominio oficial y marca MKS en la portada, con supervisión actualizada. | Revisión móvil; mantener separado el desarrollo del portal editorial. |
| [Continuidad](docs/respaldos-y-continuidad/README.md) | Cuatro paquetes DNS comprobados y restauración funcional del primario en aislamiento. | Restauración funcional del secundario y garantía integral de respaldos, automatización y retención en el cierre final. R.16 sigue abierta. |

Se conserva el orden autorizado. Continúan los mecanismos de respaldo existentes; las revisiones manuales anticipadas se reservan para casos indispensables. La prueba de acceso remoto desde otra red física sigue pendiente.

## Corte histórico · 10 de diciembre de 2026

| Frente | Comprobado | Qué falta |
|---|---|---|
| [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) | Operativo en la LAN hasta **9.1.57**: Debian y AnduinOS, prueba controlada del secundario y distribución automática por DHCP. | **9.1.58:** compatibilidad y excepciones, identificación, sincronización, portal privado, identidad, telemetría y restauración del respaldo. |
| [Energía y acceso local](docs/infraestructura/energia-dos-equipos-2026-12-10.md) | Administración desde Windows por LAN y ajuste de retroiluminación de ambos equipos sin suspender servicios. | Confirmación visual, persistencia tras un reinicio programado y medición real del consumo. |
| [Continuidad](docs/respaldos-y-continuidad/README.md) | Cinco portales privados respondieron por HTTPS en LAN tras la limpieza del 9 de diciembre. Se conserva el uso manual de Tailscale fuera de casa. | Probar la configuración final desde otra red física y tras reinicio; observar respaldos programados y duración de KeepAlive V2. Validación específica de la vista de bases de datos y restauración de CloudBeaver pendientes. R.16 sigue abierta. |

### Consolidación final autorizada, no implementada

- Incorporar **selector NAS / AnduinOS** en Control Center, con hardware, métricas, servicios, alertas e históricos separados por equipo. Conservar el enfoque de solo lectura.
- Ordenar la numeración del menú de forma consecutiva según su orden visual **después** de incorporar los módulos y pantallas. No cambiar identificadores internos ni rutas.
- En AnduinOS, la intervención anticipada se limitó al DNS secundario y a sus requisitos indispensables. Firewall integral, actualizaciones generales y nuevas cargas conservan su fase. **No se reordenan fases ni se amplía el alcance.**

## Actualización autorizada · 9 de diciembre de 2026

### Arquitectura y alcance

Todos los nuevos servicios del HomeLab se autoalojarán exclusivamente en las dos laptops disponibles: NAS Debian 13 para almacenamiento y servicios centrales, y AnduinOS para procesamiento, cargas intensivas y supervisión independiente. No se contratará alojamiento externo para Sentinel ni se adquirirán equipos o suscripciones adicionales. Se conserva la distribución física SSD/LVM existente. Control Center sigue siendo la aplicación propia central, con integraciones de lectura, identidad Jokxer, licencias respetadas y evidencias verificables.

### Inventario e integración de dispositivos (corte histórico del 9 de diciembre)

| Equipo | Función prevista | Estado |
|---|---|---|
| NAS Debian 13 | Datos, nube, hosting, bases de datos, DNS, documentos, catálogo de juegos, cámaras y Observer | Operativo; expansión pendiente |
| AnduinOS | DNS secundario; multimedia, juegos, virtualización, IA local, Sentinel y Pulse | DNS secundario operativo; demás ampliaciones según sus fases |
| iPhone 13 mini | Acceso remoto, nube, documentos y notificaciones | Modelo confirmado; integración pendiente |
| Samsung Galaxy Note9 | PhoneBox, panel táctil y controles rápidos | Modelo confirmado; integración pendiente |
| iPad | Administración portátil, documentos, multimedia y supervisión | Modelo, generación y sistema pendientes de inventario |
| Amazon Fire Tablet | Panel fijo doméstico, cámaras y acceso rápido | Modelo, generación y sistema pendientes de inventario |

Los usos móviles son propuestas aprobadas para evaluación, no pruebas de compatibilidad. Se preservará el funcionamiento habitual de los dispositivos. No se publicarán identificadores, números de serie ni datos de acceso.

### Secuencia histórica del 9 de diciembre (sustituida por la actualización del 29 de diciembre)

| Orden de ejecución pendiente | Servicio | Plataforma / tecnología |
|---:|---|---|
| 1 | [Jokxer DNS Shield](docs/infraestructura/jokxer-dns-shield.md) · supervisión propia y operaciones administrativas | Debian primario y AnduinOS secundario / AdGuard Home |
| 2 | Jokxer Media Center | AnduinOS / Jellyfin; archivos en NAS |
| 3 | Jokxer Document Center | Debian / Paperless-ngx |
| 4 | Sistema de cámaras | NAS; inventario y aislamiento previos |
| 5 | Jokxer Game Library | Debian / RomM |
| 6 | PhoneBox | Note9 como cliente; servicio en infraestructura propia |
| 7 | Integración del ecosistema móvil | iPad, Fire, iPhone 13 mini y Note9 |
| 8 | Jokxer Sentinel | AnduinOS / Healthchecks autoalojado |
| 9 | Jokxer Pulse | AnduinOS / Uptime Kuma |
| 10 | Jokxer Observer | Debian / ChangeDetection.io |
| 11 | Consolidación integral | Ambos servidores y clientes |

Esta tabla expresa el orden de trabajo restante, no una renumeración de las fases existentes. Los pendientes de recuperación, seguridad, documentación y supervisión siguen siendo transversales; no bloquean por defecto la expansión autorizada. Cada servicio tendrá evaluación de recursos, aislamiento, respaldo, reversión y validación antes de ampliar su uso.

### Ampliación histórica aprobada el 9 de diciembre

- **Sentinel:** detectar ausencia de señales de tareas programadas; éxito únicamente después de las verificaciones correspondientes. Identidad preliminar: azul negro `#101820`, dorado `#D5B46C`, blanco `#F3F3F3`.
- **Pulse:** comprobar disponibilidad desde AnduinOS; no equivale a supervisión desde Internet. Identidad preliminar: azul oscuro `#111A24`, cian `#39D5E6`, gris claro `#E7ECEF`.
- **Observer:** seguimiento espaciado de cambios en fuentes públicas, inicialmente sin navegador pesado. Identidad preliminar: verde oscuro `#152520`, ámbar `#D7A55B`, blanco cálido `#F5F1E8`.

En aquel corte los tres estaban aprobados, no desplegados. El planteamiento separado de Sentinel se reevaluará según el nuevo alcance del 29 de diciembre. Sentinel y Pulse dependen de que AnduinOS esté disponible; un fallo eléctrico común puede dejar ambos servidores sin supervisión. No se sustituye una restauración por una señal de éxito. La identidad definitiva y presupuestos se validarán al implementar cada servicio.

### Corte operativo del 9 de diciembre

Database Center: cierre operativo con PostgreSQL y MariaDB, restauraciones lógicas aisladas de ambos motores, respaldo automático observado, CloudBeaver Crimson Graphite v1.1 y acceso HTTPS privado. Control Center integra la vista de bases de datos y clasificación diferenciada de alertas; seis de seis recursos desplegados se verificaron por HTTPS. El colector reportó estado disponible, sin incidencias, y temporizador activo. La comprobación remota de Database Center es evidencia histórica manual, no monitorización continua. Jokxer Cloud cuenta con dominio HTTPS propio; el usuario confirmó acceso remoto a los cinco portales privados.

Pendientes conservados: restauración de CloudBeaver, comprobación específica de la pantalla de Database Center, persistencia de las nuevas configuraciones Nginx tras reinicio, repetición de la prueba externa tras la limpieza y seguimiento de ciclos de respaldo. No se declara cerrado R.16 por este corte. Los cortes anteriores se conservan como antecedentes.

### Cierre de jornada: conectividad privada

Se recuperó el acceso por red local a Database Center y Jokxer Cloud. Los **cinco portales privados** respondieron por HTTPS desde Windows tras retirar la redirección y los accesos temporales. En casa se usa red local directa; fuera, Tailscale se activa manualmente. La ruta por Tailscale se verificó antes de la limpieza, no desde otra red física después de ella.

File Transfer pasó la primera comprobación de Jokxer KeepAlive V2 para el gestor; la duración de la sesión sigue en observación. Siguen pendientes las pruebas de reinicio y la recuperación general R.16. **Punto de reanudación en ese corte: 9.1.1.** No cambia el orden aprobado.

[Cierre de conectividad](docs/respaldos-y-continuidad/conectividad-nas-2026-12-09.md).

## Corte histórico · 8 de diciembre de 2026

> Los cortes siguientes son antecedentes históricos; consulta el estado vigente al inicio del documento.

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

**Fase siguiente:** Vision, todavía no iniciada. Document Center concluyó la integración local; permanecen abiertos los ciclos naturales, restauración funcional y acceso externo. Se conservan los siguientes controles transversales de recuperación:

1. **Medir la automatización real.** Distinguir inicio, generación, recepción, integridad y restauración. Observar una generación nueva por horario.
2. **Ampliar las pruebas de recuperación.** Recuperar el sitio provisional y repetir la prueba de Nextcloud con la copia reproducible, en un entorno aislado.
3. **Cerrar la validación de la ruta remota de Windows.** Validar desde fuera de la LAN; distinguir en el panel estado del agente, alcance real y recibos activos o históricos.
4. **Evaluar la expansión.** Revisar capacidad, acceso, copia independiente y reversión antes de activar cualquier nuevo servicio.

## Sugerencias

- Usar el mismo formato de resultados para cada prueba: escenario, evidencia y límite.
- Mostrar en el panel el último resultado verificado y distinguirlo de una tarea que solo arrancó.
