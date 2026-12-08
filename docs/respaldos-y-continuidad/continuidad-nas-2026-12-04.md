# Continuidad del NAS · dos rutas y un despliegue detenido a tiempo

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Aplicativo](../control-center/control-center.md) · [Caso anterior](continuidad-nas-2026-12-03.md)

**Corte: 4 de diciembre de 2026.** El NAS siguió disponible por red local en las pruebas del corte. El centro de control respondió por conexión privada y la API permaneció en modo de solo lectura. Este es un caso de verificación y protección, no un anuncio de despliegue.

## El problema

Una conexión remota recuperada podía funcionar mientras fallaba el acceso local desde Windows. No era suficiente ver el cliente encendido: había que demostrar por cuál ruta viajaba cada prueba y si ambas llegaban al mismo equipo.

## Qué probé y qué decidí

| Evidencia | Resultado | Qué no demuestra |
|---|---|---|
| Acceso local y remoto en ensayo controlado | Se comprobó que ambas rutas llegaban al mismo NAS. Se revirtió el ajuste temporal y volvió a responder la ruta remota. | Acceso sostenido ni una nueva comprobación desde fuera de casa. |
| Operación sin usar VPN en casa | El panel respondió por HTTPS privado sobre LAN. Windows quedó con activación remota manual; el agente del NAS siguió activo. | Que el cliente de Windows deba quedar conectado permanentemente. |
| Auditoría de respaldos en Windows | 29 scripts y 5 tareas revisados, sin errores de sintaxis detectados en los scripts auditados. Se prepararon 8 adaptaciones y se verificaron sus 8 originales. | Que las adaptaciones estén instaladas o que un respaldo haya llegado por horario. |
| Control de despliegue | El control impidió instalar los cambios al detectar actividad de respaldo potencial. Los 8 scripts en producción quedaron intactos. | La causa de los procesos detectados ni el cierre de la certificación. |

```mermaid
flowchart LR
  A["Separar acceso local y remoto"] --> B["Probar que ambas rutas llegan al mismo NAS"]
  B --> C["Preparar y verificar ocho adaptaciones"]
  C --> D{"¿Ventana despejada?"}
  D -->|"Actividad detectada"| E["Pausar. Conservar los originales"]
  D -.->|"Aún por comprobar"| F["Desplegar y validar el ciclo"]
```

## Qué queda abierto

Investigar la actividad detectada, cerrar la adaptación de respaldos Windows y comprobar una conexión remota iniciada manualmente desde otra red. La recepción de una generación nueva en horario, la comprobación por huella y su restauración funcional se medirán por separado.

El plan de recuperación conserva **14 de 16 fases completadas**; no es un porcentaje del HomeLab completo. El [corte anterior](continuidad-nas-2026-12-03.md) conserva las pruebas de reinicio, apagado preventivo y cotejo de copias. No se modificaron energía, aplicaciones ni exposición pública en esta actualización.

**En palabras simples:** tener el sistema en marcha no obliga a instalar un cambio mientras otra tarea podría estar usándolo. Parar a tiempo protege la versión que ya funciona.
