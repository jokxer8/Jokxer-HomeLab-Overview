# Infraestructura y catálogo de servicios

**Corte 1 ene.:** recuperación de conectividad tras cambio de red: 3/3 reservas, 6/6 montajes de solo lectura, DNS 18/18, diez portales y servicios comprobados en el alcance local. [Recuperación del 1 de enero](bitacora-nas-2027-01-01.md). La validación externa y el origen de portales públicos son pendientes.

**Actualización del 30/11:** [Caso de continuidad](../respaldos-y-continuidad/continuidad-nas-2026-11-30.md).

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Control Center](../control-center/control-center.md) · [Respaldos](../respaldos-y-continuidad/resultados-de-respaldo.md)

Este documento reúne la plataforma, los servicios y las decisiones que permiten entender el HomeLab sin confundir el estado del NAS con el del aplicativo.

## Continuidad del acceso privado · 1 de diciembre de 2026

La configuración web se probó sin la interfaz privada en aislamiento. La recarga en producción se confirmó con pruebas externas autorizadas; el portal público y Nextcloud siguieron respondiendo. No se amplió la exposición del NAS y queda por probar un reinicio. [Caso y decisiones](../respaldos-y-continuidad/continuidad-nas-2026-12-01.md#dificultades-y-decisiones).

## Infraestructura desplegada

El HomeLab tiene dos equipos. **Debian** concentra almacenamiento, Nextcloud, respaldos, hosting y servicios ligeros. **AnduinOS** ofrece DNS secundario y aloja Jellyfin; conserva la asignación a servidores de juegos, virtualización e IA local. El NAS aloja Document Center, integrado y validado localmente para uso personal; copia cifrada inicial de infraestructura comprobada. [Corte del 29 dic.](bitacora-nas-2026-12-29.md).

| Área | Implementación | Estado |
|---|---|---|
| Sistema base | Debian 13 en una Dell reutilizada | Operativo |
| NAS | Compartición de archivos SMB/NFS | Servicios desplegados; validación final de permisos desde clientes pendiente |
| Contenedores | Docker y Docker Compose | Activos; los datos de Docker se mantienen en un volumen de servicios |
| Nube personal | Nextcloud 34.0.6 con MariaDB y Redis | Operativo en la última prueba; restauración incremental validada |
| Acceso web | HTTPS local con Nginx y acceso remoto privado con Tailscale/Serve | Probado; no publicado directamente en Internet |
| Sincronización | Cliente oficial de Nextcloud en Windows, una cuenta y una carpeta | Sincronización bidireccional y archivos bajo demanda probados |
| Red | Ethernet y firewall nftables | Validados; reglas de acceso mínimas |
| Laboratorio web | Páginas sencillas para pruebas | Activas para experimentación |

## Cómo interpretar el acceso privado

Tailscale es un canal autorizado, no una medida de disponibilidad. [Matriz de acceso privado al 29 dic.](../respaldos-y-continuidad/acceso-privado-2026-12-29.md): LAN, VPN en casa y prueba fuera de casa no son equivalentes. En el [corte del 3 de diciembre](../respaldos-y-continuidad/continuidad-nas-2026-12-03.md), la nube y el panel funcionaron por LAN, aunque Windows no tenía acceso por VPN. La portada pública del portal es independiente. El catálogo describe el propósito y el nivel de cada servicio, no su estado en tiempo real.

## Catálogo de servicios

El catálogo reúne **25 iniciativas**. El estado de cada fila distingue operación, validación y planificación; no reemplaza el inventario técnico.

| Servicio | Propósito | Estado |
|---|---|---|
| [Jokxer Cloud · Nextcloud](jokxer-cloud.md) | Archivos y sincronización | 🟢 Operativo; UI v2.3 |
| Sistema de respaldos | Protección y recuperación | 🟢 Implementado |
| Acceso remoto Tailscale | Conectividad privada segura | 🟡 Configurado en NAS; pruebas externas históricas; configuración vigente por validar |
| Docker | Infraestructura de contenedores | 🟢 Operativo |
| Hosting web multiproyecto | Alojar páginas web propias y de terceros | 🟡 Piloto validado |
| [Primer sitio web de terceros](https://mukiensang.com/) | Portal académico alojado en el NAS | 🟡 Portada provisional publicada |
| [Jokxer File Transfer](jokxer-file-transfer.md) | Biblioteca única, transferencias y supervisión | 🟢 Operativo; copia masiva e historial específico pendientes |
| Jokxer Game Library (biblioteca de videojuegos) | Catálogo y descarga privada | 🔵 Planificado |
| [Jokxer Media Center](bitacora-nas-2026-12-29.md) | Multimedia (AnduinOS y almacenamiento NAS) | 🟢 Desplegado; reproducción local verificada, remoto pendiente |
| [Jokxer Document Center](../aplicaciones/README.md#document-center) | Digitalización, clasificación y búsqueda | 🟢 Implementado e integrado localmente; copia cifrada inicial comprobada, ciclos naturales/restauración funcional pendientes. |
| Servidores de videojuegos | Minecraft y otros juegos compatibles  (AnduinOS) | 🔵 Planificado |
| [Jokxer Database Center](../aplicaciones/README.md#database-center) | PostgreSQL y MariaDB para proyectos | 🟡 Operativo; restauración lógica de tres componentes, arranque integral de consola y ciclo v3 pendientes. |
| Inteligencia artificial local | Modelos y asistentes privados  (AnduinOS) | 🔵 Planificado |
| Máquinas virtuales | Laboratorios y experimentación  (AnduinOS) | 🔵 Planificado |
| [Monitorización centralizada](../control-center/control-center.md) | Rendimiento, disponibilidad e historial | 🟢 Panel desplegado por HTTPS privado; ensayos de continuidad pendientes |
| [Jokxer DNS Shield](jokxer-dns-shield.md) | Resolución y filtrado DNS de la red doméstica | 🟢 Operativo; integración de lectura y DNS redundante probados, restauración secundaria y acceso externo pendientes |
| Portal de servicios Jokxer | Administración y acceso centralizado | 🔵 Planificado |
| Jokxer Vision | Videovigilancia privada y consulta | 🔵 Siguiente frente, no iniciado; tecnología pendiente |
| Jokxer Cipher (nombre de trabajo) | Gestión personal de credenciales y 2FA | 🔵 Planificado |
| PhoneBox | Panel táctil auxiliar y accesos rápidos | 🔵 Planificado |
| Jokxer Pulse | Disponibilidad observada independientemente | 🔵 Planificado |
| Jokxer Observer | Seguimiento de cambios web | 🔵 Planificado |
| Supervisión independiente y notificaciones | Ausencia de señales y alertas fuera del panel; revisión de Sentinel | 🔵 Planificado; no duplicar Control Center |
| Jokxer Companion (nombre de trabajo) | Mascota virtual original e integración opcional | 🔵 Planificado |
| Ecosistema móvil Jokxer | Centro de mando y dispositivos auxiliares | 🔵 Planificado |

El primer respaldo diario de Nextcloud ya está validado. El hosting multiproyecto tiene un piloto y una primera portada provisional de terceros; aún no representa una plataforma multiproyecto en producción. Database Center opera en privado con PostgreSQL y MariaDB; la restauración lógica de su consola CloudBeaver está comprobada, pero el arranque y acceso funcional restaurados siguen pendientes. El portal central Jokxer sigue planificado y no es la portada académica.

## Avances que ya se realizaron

### 1. Base del NAS y almacenamiento

Se instaló Debian 13, se configuró la administración por SSH y se dejó el equipo operativo por Ethernet. El SSD Kingston de 2 TB usa LVM para el sistema, los servicios y los datos. Docker quedó separado en su área de servicios. Un disco externo de 5 TB aloja los datos de Nextcloud y existe un volumen aparte para el laboratorio.

La distribución del SSD está en uso y se conserva sin reformatear, reparticionar ni redimensionar. El volumen de laboratorio se aisló tras confirmar degradación del disco; los datos de Nextcloud quedaron en su almacenamiento separado.

### 2. Servicios y sincronización

Se desplegaron SMB/NFS, Docker, Nextcloud, MariaDB, Redis y páginas web de prueba. Se comprobó el acceso HTTPS local y el acceso remoto mediante la red privada Tailscale. En Windows se probó la navegación, apertura, carga y sincronización en ambos sentidos utilizando una sola cuenta y una sola carpeta.

### 3. Respaldos y recuperación de Nextcloud

- El ciclo de respaldo comprueba la integridad con SHA-256, impide ejecuciones simultáneas y evita escribir cuando faltan montajes requeridos.
- Se validó una **restauración incremental aislada**: se restauraron la base de datos y los archivos, y se probaron descarga, escritura y eliminación sin alterar producción.
- Se interrumpió un respaldo de forma controlada y se reinició el NAS. La recuperación devolvió Nextcloud a funcionamiento normal y no dejó una recuperación pendiente.
- El primer disparo diario posterior a los ajustes terminó con éxito el 26 de noviembre. Se verificaron SHA-256 y salida del modo de mantenimiento. La exportación semanal y la recepción asistida se validan por separado.
- Se verificaron copias independientes en Windows con SHA-256, BitLocker y permisos restrictivos. La retención separa las ventanas semanales y mensuales de la copia histórica protegida.
- Se corrigió la reexportación para poder regenerar la misma instantánea sin cambiar el archivo comprimido en el caso probado. El receptor conserva el control de integridad y evita duplicados.
- Se respaldaron y volvieron a importar las imágenes de Nextcloud, MariaDB y Redis. Las imágenes y los datos se conservan por separado.

### 4. Piloto de hosting y primer portal

- Nginx sirvió el sitio de muestra y la portada de la Dra. Mu-kien Sang Ben. Solo la portada provisional se publicó por el túnel HTTPS; Nextcloud siguió privado.
- El sitio de muestra se restauró en Nginx aislado con HTTP 200 y contenido idéntico. El respaldo integral que incluye la portada provisional llegó a Windows con SHA-256 coincidente, en una ejecución asistida.
- Se validó y aplicó la recarga atómica del firewall conservando las reglas de acceso. El sondeo desde el cliente Windows autorizado confirmó conectividad TCP a SSH y HTTPS por la red local; los servicios internos ensayados permanecieron aislados. [Resultados de hosting](hosting-web.md) · [Caso del portal](https://github.com/jokxer8/Portal-Mukien-Sang-Ben-Overview).

## Decisiones de seguridad y estabilidad

- **Acceso privado:** Nextcloud se mantiene dentro de la LAN y Tailscale; no se publica directamente en Internet ni se abren puertos WAN para el servicio.
- **Mínimo acceso:** el firewall mantiene reglas restrictivas y SMB/NFS quedan para redes privadas.
- **Pruebas aisladas:** la restauración se valida en un entorno separado para reducir el riesgo a los datos de producción.
- **Autenticación:** las cuentas de Nextcloud tienen TOTP y códigos de recuperación configurados; el correo saliente tuvo una prueba exitosa.
- **Almacenamiento protegido:** no se modifica el particionado ni los volúmenes LVM del SSD Kingston de 2 TB.
- **Disco de laboratorio:** el HDD de 1 TB, con antecedente de sectores pendientes, no se usa para información crítica ni como copia fiable.
- **Privacidad de publicación:** no se incluyen credenciales, claves, tokens, direcciones internas ni identificadores de los discos.
