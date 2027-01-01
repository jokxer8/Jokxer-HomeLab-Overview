# Continuidad de red · verificación tras un cambio de infraestructura

**Actualización posterior · 1 ene.:** [Recuperación del 1 de enero](bitacora-nas-2027-01-01.md). Este registro mantiene el corte histórico previo a la recuperación; sus pendientes no representan el estado acreditado posterior.

[Inicio](../../README.md) · [Infraestructura](README.md) · [Continuidad](../respaldos-y-continuidad/README.md)

**Corte documental: 31 de diciembre de 2026.**

Un cambio de equipo de red requiere comprobar de nuevo la conectividad y las dependencias de un laboratorio doméstico. Que una aplicación haya funcionado en una prueba anterior no acredita que esté disponible después de un cambio. El historial de pruebas se conserva; no se han acreditado nuevas validaciones de conectividad ni de recuperación en este corte.

## Método de continuidad

| Etapa | Evidencia necesaria |
|---|---|
| Inventariar el cambio | Identificar el equipo y revisar la configuración pertinente antes de intervenir. |
| Verificar conectividad local | Comprobar que cada equipo responde y que la resolución de nombres funciona. |
| Proteger el almacenamiento | Confirmar el volumen correcto montado en su destino antes de cualquier respaldo. |
| Verificar las aplicaciones | Probar una respuesta funcional autenticada y distinguir falta de datos de fallo confirmado. |
| Verificar continuidad | Comprobar integridad y recuperación por separado, conservando las pruebas anteriores. |

Son criterios de comprobación, no resultados de pruebas ya ejecutadas. No se alteran los servicios para dar por cerrada una etapa sin evidencia. El [alcance de las pruebas de acceso privado](../respaldos-y-continuidad/acceso-privado-2026-12-29.md) se mantiene fechado; la siguiente comprobación no amplía exposición pública.

La preparación de [respaldo de Document Center](../respaldos-y-continuidad/document-center-respaldo-2026-12-29.md) conserva su progreso acreditado. Primero corresponde revalidar las dependencias; después, completar los pasos de captura, cifrado y restauración todavía pendientes. El [Plan Maestro](../../PLAN-MAESTRO.md) conserva su secuencia. No se divulgan datos operativos privados ni detalles de la configuración.
