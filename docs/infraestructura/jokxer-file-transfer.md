# Jokxer File Transfer: una biblioteca, dos formas de acceso

**Seguimiento al 29 dic.:** [estado de acceso privado](../respaldos-y-continuidad/acceso-privado-2026-12-29.md). Las pruebas HTTPS de administración y gestor de 9/12 dic. fueron controladas dentro de casa. La descarga externa autenticada de una muestra no certifica la VPN de esos roles.

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Infraestructura](infraestructura.md)

## Reseña: de SFTPGo a una biblioteca con tres portales

[Ver la galería de identidades](../diseno/identidades-jokxer.md).

Jokxer File Transfer se apoya en [**SFTPGo 2.7.6**](https://github.com/drakkan/sftpgo/releases/tag/v2.7.6), ejecutado en contenedores. No reescribí su motor: adapté la interfaz, la localización y la forma de acceder a los archivos. El problema era ofrecer **una sola biblioteca**, sin duplicar archivos y sin dar a un colaborador los permisos de quien la administra.

| Portal | Qué hace | Cómo se reconoce |
|---|---|---|
| Administración | Administra el servicio y sus recursos. Su acceso es privado. | Fondo negro azulado; acento azul eléctrico. |
| Gestor | Organiza la biblioteca y sube archivos. Su acceso es privado. | Fondo negro verdoso; acento esmeralda. |
| Colaboradores | Consultan y descargan con los permisos concedidos. | Fondo petróleo oscuro; acento turquesa. |

### Del acceso predeterminado a una pantalla propia

[![Portal del Gestor: pantalla de acceso dividida en dos paneles, con fondo verde oscuro y botón esmeralda](../../assets/identidad/file-transfer-acceso-gestor.png)](../../assets/identidad/file-transfer-acceso-gestor.png)

*Captura real del acceso del Gestor. A la izquierda, la marca y el propósito del servicio; a la derecha, el formulario vacío. No es un enlace al portal ni muestra una sesión iniciada.*

<img src="../../assets/identidad/favicon-file-transfer-colaboradores.png" alt="Diseño del favicon de Colaboradores: J dentro de una carpeta turquesa, con flechas y dos figuras" width="112">

*Diseño original del favicon de Colaboradores. El turquesa distingue ese rol del esmeralda del Gestor que se ve en la captura.*

**Diseño y evolución visual.** La J se integra con una carpeta y flechas de transferencia, en lugar de los servidores del Control Center. Los tres portales usan una pantalla de acceso de dos paneles y favicons propios de 64 × 64. Se comprobaron los tres recursos por HTTPS y sus huellas. Las iteraciones aprobadas fueron **V5 en claro** y **V7 en oscuro**: son versiones del diseño local, no del motor SFTPGo. Se registraron **1.040 claves** en el diccionario en español, lo que no garantiza la traducción de todos los mensajes dinámicos.

| Hito | Evidencia |
|---|---|
| 5 de diciembre · Base y separación | Biblioteca de **2 TB** reservados, controles de montaje y permisos por rol, y pantalla HTTPS visible desde Internet. |
| 7 de diciembre · Personalización y transferencia | Panel avanzado de subida activo. Una subida de **512 MiB** y la descarga autenticada externa del archivo de prueba se verificaron con SHA-256. |
| 7 de diciembre · Enlace puntual | El enlace sin sesión abrió y el navegador inició la descarga. No apareció el panel avanzado con velocidad y tiempo restante; esta prueba no certifica la transferencia completa por esa vía. |

## Cierre operativo · 8 de diciembre

Se probó la recuperación de infraestructura en aislamiento y se consolidó el respaldo de la configuración, el inventario y el colector del panel. **La descarga nativa quedó como vía oficial**; se retiró el panel avanzado de descarga. La descarga autenticada de control sigue siendo evidencia válida, no una prueba de la transferencia completa con enlace sin sesión. [Respaldo, telemetría y pendientes](../respaldos-y-continuidad/file-transfer-respaldo-y-telemetria.md).

## Evidencia anterior · 5 de diciembre

**Corte: 5 de diciembre de 2026, Santo Domingo.** SFTPGo se instaló sobre almacenamiento dedicado y ya se observó la pantalla de acceso del portal HTTPS. Que cargue el portal no significa que los archivos sean públicos ni que el acceso externo completo esté certificado.

| Uso | Cómo está diseñado | Qué se comprobó |
|---|---|---|
| Gestionar la biblioteca | Una cuenta gestora sube y organiza el contenido. Los colaboradores no reciben almacenamiento separado. | Se verificaron los permisos de dos cuentas y una subida y descarga de control. |
| Consultar como colaborador | Cuenta registrada con permiso para listar y descargar, sin editar ni borrar. | Permisos de las cuentas verificadas en el entorno privado; falta la prueba desde Internet. |
| Compartir un archivo puntual | Enlace específico en lugar de abrir acceso a toda la biblioteca. | La descarga anónima por Internet queda pendiente de una prueba específica. |

**Lo que aprendí del almacenamiento:** ver una carpeta no basta para confiar en ella. El montaje se corrigió sin recrear el volumen y se verificó que, si el volumen no está montado, el servicio no puede usar un directorio alternativo. La reserva nominal de **2 TB** quedó comprobada, con **13/13 controles de estabilidad**. Una descarga de prueba coincidió por SHA-256 entre Debian y Windows.

**Separación de acceso:** el túnel sirve el portal de descarga, no la administración. En las comprobaciones del proxy, la pantalla de acceso respondió y las rutas administrativas probadas no quedaron disponibles por ese camino. Falta probar desde fuera la sesión autenticada, los permisos, una descarga y la trazabilidad de extremo a extremo.

## Sesión del gestor · 9 de diciembre de 2026

Se desplegó **Jokxer KeepAlive V2** y pasó una primera comprobación autenticada. Queda observar una sesión prolongada. Los portales de gestión y administración respondieron por HTTPS en la validación LAN posterior. [Ver el cierre](../respaldos-y-continuidad/conectividad-nas-2026-12-09.md).

## Alta de colaboradores · 12 de diciembre de 2026

Se reutilizó el grupo de consulta y descarga validado anteriormente para incorporar una cuenta nueva. El alta quedó confirmada; el primer inicio de sesión no se registró en este corte. Así se distingue una política ya probada de la actividad de una cuenta nueva.
