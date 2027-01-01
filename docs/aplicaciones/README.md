# Aplicaciones de Jokxer HomeLab

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Galería de identidades](../diseno/identidades-jokxer.md)

Un ecosistema de aplicaciones que une infraestructura reutilizada, desarrollo propio y software libre personalizado. Esta es la vitrina permanente: cada miniatura lleva a la historia técnica y las pruebas de su aplicación. Las capturas corresponden a entregas aprobadas, **no a un estado en vivo**. Se conservan las seis identidades originales y se incorpora Document Center con sus recursos suministrados el 1 de enero.

## Vitrina visual

| [NAS Control Center](#control-center) | [Jokxer File Transfer](#file-transfer) | [Jokxer Cloud](#cloud) |
| :---: | :---: | :---: |
| [<img src="../../assets/identidad/emblema-control-center-v2.png" width="56" alt="Identidad de NAS Control Center">](#control-center) | [<img src="../../assets/identidad/favicon-file-transfer-colaboradores.png" width="56" alt="Identidad de Jokxer File Transfer">](#file-transfer) | [<img src="../../assets/identidad/cloud/favicon.png" width="56" alt="Identidad de Jokxer Cloud">](#cloud) |
| [<img src="../../assets/control-center/panel-general-v2-2026-12-07.png" width="225" alt="Panel general V2 del 7 de diciembre">](#control-center) | [<img src="../../assets/identidad/file-transfer-acceso-gestor.png" width="225" alt="Acceso del Gestor, formulario vacío">](#file-transfer) | [<img src="../../assets/identidad/cloud/pantalla-acceso.webp" width="225" alt="Pantalla de acceso verde y azul">](#cloud) |
| Control y diagnóstico de servicios | Biblioteca y transferencias por rol | Nube privada y sincronización |
| **Operativo en LAN** | **Transferencia verificada históricamente** | **Operativo en LAN** |
| React · TypeScript · API de lectura | SFTPGo · tema propio | Nextcloud · UI propia |
| [Evolución y evidencia](#control-center) | [Evolución y evidencia](#file-transfer) | [Evolución y evidencia](#cloud) |

| [Jokxer Database Center](#database-center) | [Jokxer DNS Shield](#dns-shield) | [Jokxer Media Center](#media-center) |
| :---: | :---: | :---: |
| [<img src="../../assets/identidad/database-center/logo-compacto.svg" width="56" alt="Identidad de Jokxer Database Center">](#database-center) | [<img src="../../assets/identidad/dns-shield/favicon.svg" width="56" alt="Identidad de Jokxer DNS Shield">](#dns-shield) | [<img src="../../assets/identidad/media-center/favicon.png" width="56" alt="Identidad de Jokxer Media Center">](#media-center) |
| [<img src="../../assets/identidad/database-center/pantalla-acceso.webp" width="225" alt="Acceso carmesí y grafito">](#database-center) | [<img src="../../assets/identidad/dns-shield/pantalla-acceso.png" width="225" alt="Acceso con escudo dorado">](#dns-shield) | [<img src="../../assets/identidad/media-center/pantalla-acceso.webp" width="225" alt="Acceso con fondo de cine">](#media-center) |
| Consola privada de bases de datos | Supervisión y filtrado DNS | Biblioteca multimedia privada |
| **Operativo; restauración funcional pendiente** | **18/18 consultas DNS comprobadas** | **Reproducción local verificada** |
| CloudBeaver · PostgreSQL · MariaDB | AdGuard Home · panel propio | Jellyfin · NFS · supervisión |
| [Evolución y evidencia](#database-center) | [Evolución y evidencia](#dns-shield) | [Evolución y evidencia](#media-center) |

| [Jokxer Document Center](#document-center) |
| :---: |
| [<img src="../../assets/identidad/document-center/favicon.png" width="56" alt="Jokxer Document Center: J fucsia con documento blanco sobre grafito">](#document-center) |
| [<img src="../../assets/identidad/document-center/pantalla-acceso.webp" width="225" alt="Pantalla de acceso con fondo de archivadores fucsia y formulario vacío">](#document-center) |
| Gestión documental, OCR y búsqueda |
| **Implementado e integrado en LAN · uso personal** |
| Paperless-ngx · PostgreSQL · Redis |
| [Evolución y evidencia](#document-center) |

Las miniaturas enlazan a sus fichas; para abrir la captura original o ver la marca en detalle, consulta la [galería de identidades](../diseno/identidades-jokxer.md). Ninguna imagen enlaza a un portal privado de acceso.

## Evolución, aporte y pruebas

<a name="control-center"></a>
### NAS Control Center

**Aporte propio:** aplicación React/TypeScript con API de lectura, colectores y diagnóstico que distingue fallas de métricas ausentes. No administra ni modifica los servidores.

- **7 dic.** Identidad V2, cabecera y panel rediseñados. [Reseña y captura](../control-center/control-center.md#identidad-visual-v2--7-de-diciembre-de-2026).
- **13–18 dic.** Integraciones de lectura DNS y multimedia; visualización de reproducción activa, 12/12 controles visuales de escritorio. [Desarrollo y resultados](../control-center/control-center.md).
- **1 ene.** Recuperación local y revalidación de 14 paquetes existentes. Posteriormente integración de Document Center (16), ampliación de Database Center (13), 17 nuevas métricas (685), doce reglas y 6/6 módulos visuales. [Integración y pruebas](../control-center/integracion-centros-2027-01-01.md).

**Pendiente:** acceso desde otra red y recuperación integral. [Prueba la demo con datos ficticios](../../demos/control-center/README.md).

<a name="file-transfer"></a>
### Jokxer File Transfer

**Base:** SFTPGo. **Aporte propio:** interfaz, localización, marca y separación de administración, gestor y colaboradores; el motor sigue siendo SFTPGo.

- **5–7 dic.** Biblioteca compartida por roles, variantes visuales clara y oscura, subida y descarga autenticada de una muestra de 512 MiB verificadas por SHA-256.
- **8 dic.** Descarga nativa como vía oficial, recuperación de infraestructura aislada y telemetría documentadas.
- **1 ene.** Entrada local recuperada en el conjunto de portales evaluados; no acredita acceso externo por rol.

[Historia, evidencia y límites](../infraestructura/jokxer-file-transfer.md) · [Diseño](../diseno/identidades-jokxer.md#jokxer-file-transfer-sftp).

<a name="cloud"></a>
### Jokxer Cloud

**Base:** Nextcloud. **Aporte propio:** integración de nube privada, tema, favicon, cabecera, bienvenida y continuidad de sus recursos gráficos.

- **8 dic.** UI v2.3 corregida tras un problema de estilos; recursos y retorno de funcionamiento verificados.
- **9–12 dic.** Acceso HTTPS local revisado. No equivale a comprobar nuevas sincronizaciones.
- **1 ene.** Recuperación local del portal.

**Pendiente:** comprobación externa y cobertura de una generación de respaldo con la última identidad. [Evolución y pruebas](../infraestructura/jokxer-cloud.md).

<a name="database-center"></a>
### Jokxer Database Center

**Base:** CloudBeaver Community, PostgreSQL y MariaDB. **Aporte propio:** configuración, identidad Crimson Graphite, integración de telemetría y arquitectura de recuperación.

- **8 dic.** Tema v1.1 aprobado; conexión y pruebas de ambos motores con datos desechables.
- **9–17 dic.** Vista de supervisión desplegada y validada, recuperación lógica histórica de ambos motores.
- **1 ene.** Acceso local recuperado; respaldo cifrado con 6/6 componentes verificados y tres restauraciones lógicas aisladas. 26 generaciones por destino. [Protección y límites](../respaldos-y-continuidad/proteccion-centros-2027-01-01.md#database-center).

[Historia técnica](../infraestructura/jokxer-database-center.md) · [Diseño Crimson Graphite](../diseno/crimson-graphite.md).

<a name="dns-shield"></a>
### Jokxer DNS Shield

**Base:** AdGuard Home. **Aporte propio:** configuración redundante, marca, interfaz y supervisión de lectura de dos motores.

- **12–18 dic.** Panel integrado; resolución coherente de ocho nombres privados en ambos resolutores.
- **1 ene.** 18/18 consultas correctas después de sustituir la red; DNS automático confirmado en el móvil.

**Pendiente:** verificación externa, restauración secundaria y revisión móvil. [Evolución y alcance](../infraestructura/jokxer-dns-shield.md).

<a name="media-center"></a>
### Jokxer Media Center

**Base:** Jellyfin. **Aporte propio:** identidad visual, separación entre almacenamiento y procesamiento, montaje de biblioteca y colector de supervisión.

- **15 dic.** Muestra musical de 146 canciones, diez álbumes y reproducción comprobada.
- **18 dic.** Detección de reproducción activa, integración y 12/12 comprobaciones visuales en escritorio.
- **1 ene.** Seis montajes de solo lectura recuperados; pruebas locales confirmadas.

**Pendiente:** recuperación aislada y acceso fuera de casa. [Validación inicial](../infraestructura/bitacora-nas-2026-12-15.md) · [Evolución del panel](../control-center/control-center.md#media-center--cierre-de-pruebas-de-escritorio-del-18-de-diciembre).

<a name="document-center"></a>
### Jokxer Document Center

**Base:** Paperless-ngx, PostgreSQL y Redis. **Aporte propio:** integración, identidad Fuchsia Graphite v1.3.1 (29 dic.), clasificación documental, aislamiento y pruebas de permisos y recuperación. [Identidad visual](../diseno/identidades-jokxer.md#jokxer-document-center).

- **29 dic.** Validación local para uso personal, incluyendo escritura autorizada, importación con OCR y 33/33 artefactos íntegros con datos ficticios.
- **30 dic.** Protector de almacenamiento y destinos de respaldo preparados; la copia y su restauración no quedaron certificadas.
- **1 ene.** Primera copia cifrada de infraestructura local y externa coincidente, descifrado e integridad confirmados (9/9 inventario, 8/8 componentes). Integración local con Control Center completada. Pendientes: ciclo programado, integridad periódica, restauración funcional y acceso externo.

[Validación funcional](../infraestructura/document-center-validacion-2026-12-29.md) · [Preparación y alcance de respaldo](../respaldos-y-continuidad/document-center-respaldo-2026-12-29.md).

## Proyectos relacionados

| Proyecto | Vitrina propia |
|---|---|
| Jokxer.dev | [Portafolio web y Collaborators](https://github.com/jokxer8/Jokxer-Portfolio-Showcase) |
| Portal de la Dra. Mu-Kien Sang Ben | [Evolución del portal académico](https://github.com/jokxer8/Portal-Mukien-Sang-Ben-Overview) |
| Jokxer Luanti | [Castillo Jokxer y servidor de juego](https://github.com/jokxer8/Jokxer-Luanti-Overview) |

## Cómo se mantiene esta vitrina

Cada cambio confirmado actualiza aquí el hito, su fecha, contribución y enlace a evidencia. El registro detallado se mantiene en las bitácoras; no se sustituyen ni se presentan personalizaciones como desarrollo de la base de terceros. Las futuras aplicaciones se incorporan al catálogo cuando exista implementación verificable, manteniendo la secuencia del [Plan Maestro](../../PLAN-MAESTRO.md). El código operativo y los detalles sensibles permanecen privados. Las capturas pueden conservarse como evidencia histórica identificada por su corte.
