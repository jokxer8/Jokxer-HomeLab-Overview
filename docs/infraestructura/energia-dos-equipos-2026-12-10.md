# Energía y operación de los dos equipos

**1 ene.:** AnduinOS conserva perfil balanced, 8/8 gobernadores powersave, servicio de perfil y temporizador de pantalla habilitados. No se midió consumo ni se confirmó la última ejecución del temporizador. [Recuperación del 1 de enero](bitacora-nas-2027-01-01.md).

[Infraestructura](README.md) · [DNS Shield](jokxer-dns-shield.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

**10 de diciembre de 2026, hora de Santo Domingo.** Se ajustaron ambas laptops para apagar la retroiluminación al cerrar la tapa sin suspender los servicios. La telemetría confirmó pantalla apagada y retorno del brillo al abrirla. Se conservó la GPU y no se aplicaron límites artificiales de rendimiento. Se apagó Bluetooth donde no se utiliza.

| Equipo | Evidencia al terminar el tramo energético |
|---|---|
| Debian NAS | Retroiluminación apagada con tapa cerrada; Control Center respondió y se observaron 8/8 contenedores en ejecución. |
| AnduinOS | Perfil equilibrado, SSH, red y Crafty operativos. En esta comprobación, anterior al despliegue DNS secundario, había 1/1 contenedores activos. |

**Incidencia y lección:** una lectura no disponible en un sensor no prueba una avería. En el NAS se contrastó el estado de la tapa con la potencia de la retroiluminación y con la disponibilidad de los servicios. La comprobación por software no sustituye la inspección visual.

Quedan pendientes una confirmación visual, la comprobación tras un reinicio programado y medir la potencia con un método consistente. No se atribuye ahorro en vatios ni autonomía de batería sin medición. La administración de ambos equipos desde Windows por red local fue comprobada con claves separadas; no forma parte de la prueba pendiente desde otra red física.
