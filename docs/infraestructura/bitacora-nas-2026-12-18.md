# Jokxer HomeLab · Avances del 17 y 18 de diciembre de 2026

**Registro histórico:** la reanudación por 1.46 fue superada el mismo 18 dic.; las pruebas de 1.47.20 y los avances siguientes están en el [corte del 29 de diciembre](bitacora-nas-2026-12-29.md). Se conserva la evidencia de este momento.

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Control Center](../control-center/control-center.md) · [Respaldos](../respaldos-y-continuidad/README.md)

## Qué entregué

Incorporé **Jokxer Media Center** al **NAS Control Center**. Jellyfin reproduce desde AnduinOS y el NAS conserva los archivos. El panel privado ahora consulta datos reales de disponibilidad, biblioteca y actividad; no administra Jellyfin.

```text
Jellyfin → captura periódica → API privada → Centro multimedia
```

| Comprobación | Evidencia | Límite |
|---|---|---|
| Telemetría de Media Center | Captura automática cada cinco minutos; 6 bibliotecas, 146 canciones y 10 álbumes en la revisión. | Pendiente confirmar cómo se refleja una reproducción en curso y cómo se muestran datos parciales o vencidos. |
| Interfaz de Control Center | Se revisó visualmente el módulo publicado y se comprobaron 5 de 5 recursos HTTPS con su tipo de contenido correcto. | Corresponde a una revisión de escritorio del panel real; no a la [demo pública con datos ficticios](../../demos/control-center/README.md). |
| Database Center | Vista corroborada con datos reales de tres servicios; se contrastó la programación de respaldo con la hora local. | CloudBeaver estaba en ejecución sin comprobación de salud equivalente; su restauración sigue pendiente. Un horario correcto no prueba que la copia siguiente terminó. |
| Arranque y red doméstica | Se recuperaron los enlaces privados y se verificó el funcionamiento con Ethernet como única conexión automática del NAS. | No sustituye una prueba desde otra red ni tras otro arranque. |
| Respaldos | Se registraron tres incidencias de continuidad para revisión. | No se verificó una nueva restauración ni se cerró R.16. |

## El incidente que cambió mi forma de desplegar

La página principal cargaba, pero la hoja de estilos no se servía y la petición del logotipo devolvía HTML. Al comparar el despliegue con la copia anterior vi que varios archivos habían perdido sus permisos de lectura para el servidor web. Restauré solo los permisos previstos y verifiqué cada recurso por su tipo de contenido y volví a revisar la interfaz en el navegador. El código 200 de la portada por sí solo no bastaba.

## Qué sigue

La implementación está desplegada; la validación funcional sigue abierta. El siguiente paso es observar **una reproducción activa en la captura del panel**. Después toca comprobar qué hace la interfaz si recibe datos incompletos o antiguos. Quedan separados los respaldos, la prueba desde otra red y los ajustes cosméticos. No se alteró el orden aprobado ni se añadió inversión.
