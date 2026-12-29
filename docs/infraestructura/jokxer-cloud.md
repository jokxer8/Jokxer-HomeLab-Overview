# Jokxer Cloud: una nube privada con identidad propia

**Seguimiento al 29 dic.:** [estado de acceso privado](../respaldos-y-continuidad/acceso-privado-2026-12-29.md). Los controles de 9 y 12 dic. muestran acceso de entrada y ruta privada en casa, no validación externa de la configuración vigente.

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Infraestructura](README.md)

Jokxer Cloud es la nube privada de HomeLab. [Nextcloud](https://docs.nextcloud.com/server/stable/admin_manual/configuration_server/theming.html) sigue a cargo de los archivos y la sincronización. Mi trabajo estuvo en la experiencia de uso: una pantalla de acceso reconocible, una cabecera clara y una bienvenida en español. No se cambió el propósito del servicio ni se abrió su acceso a Internet.

| Qué cambió | Qué se comprobó |
|---|---|
| Pantalla de acceso, logotipo, cabecera y favicon | Los recursos personalizados quedaron instalados; la cabecera corregida se verificó por SHA-256. |
| Jokxer Cloud UI v2.3 | El ajuste de estilos se recuperó tras un problema de permisos que dejó vacía la configuración CSS. La revisión técnica confirmó los recursos disponibles y Nextcloud fuera de mantenimiento. |
| Bienvenida institucional | Se configuró el material de bienvenida en español y una plantilla para nuevas cuentas. |
| Continuidad | Se incorporaron los recursos gráficos al mecanismo de respaldo existente, en vez de crear un proceso paralelo. |

El corte operativo del 8 de diciembre confirmó Nextcloud 34.0.6 en servicio. Queda por comprobar el contenido de una generación programada que incluya los nuevos recursos y revisar visualmente los últimos ajustes de cabecera y bienvenida. **UI v2.3** identifica la personalización, no una versión de Nextcloud.

**Qué me dejó el incidente del CSS:** comprobar primero que el archivo se puede leer y no está vacío, y conservar la última versión funcional antes de aplicar un cambio visual.

[Ver el logotipo, el favicon y la bienvenida de Jokxer Cloud](../diseno/identidades-jokxer.md#jokxer-cloud).

## Conectividad · 9 de diciembre de 2026

Se recuperó el acceso directo en la red doméstica. La prueba final desde Windows devolvió 302 con TLS válido; confirmó la entrada web, no la sincronización. La ruta Tailscale se comprobó antes de la limpieza. [Ver pruebas y alcance](../respaldos-y-continuidad/conectividad-nas-2026-12-09.md).
