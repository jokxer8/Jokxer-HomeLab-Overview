# Document Center · De la preparación al respaldo recuperable

> **Nota posterior · 1 ene.** La preparación registrada aquí es histórica. Kelvin ratificó la política de infraestructura y código solamente; se deshabilitó la captura de datos anterior, conservándola. Se generó y verificó una primera copia cifrada dentro del alcance vigente, con 9/9 inventario e integridad 8/8 tras descifrado. [Nuevo registro y limitaciones](proteccion-centros-2027-01-01.md). Ciclos naturales, integridad periódica y restauración funcional siguen pendientes.

**Actualización 1 ene.:** [Recuperación del 1 de enero](../infraestructura/bitacora-nas-2027-01-01.md). Recuperación local acreditada; retomar preparación criptográfica (12.7.4) según Kelvin. Protector exacto y condiciones de captura deben verificarse antes del respaldo; todavía no existe una nueva generación cifrada ni restaurada.

[Inicio](../../README.md) · [Continuidad](README.md) · [Validación funcional](../infraestructura/document-center-validacion-2026-12-29.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

**Corte operativo: 29 de diciembre de 2026 (noche). Revisión documental: 30 de diciembre.**

Después de validar la gestión documental para uso personal, el siguiente objetivo es poder recuperar tanto los archivos como sus registros y la configuración del servicio. Se aprovechan patrones del propio HomeLab en lugar de duplicar servicios.

| Etapa | Estado acreditado | Alcance |
|---|---|---|
| Análisis e inventario | Completados | Reutilización del patrón de respaldo existente. |
| Protección de almacenamiento | Probada | Tres volúmenes y cinco directorios verificados en el escenario normal. |
| Destinos protegidos | Preparados | Dos ubicaciones independientes de almacenamiento con permisos restrictivos; no son todavía copias. |
| Componentes de captura | Creados | Captura documental e infraestructura separadas; ambos pasaron sintaxis y permisos, **no se ejecutaron**. |
| Cifrado | En preparación | Herramientas disponibles inventariadas; quedan recuperación de claves, cifrado y descifrado por comprobar. |
| Restauración e integración | Pendientes | Sin nueva generación recuperada, temporizador ni supervisión acreditados. |

## Qué debe demostrar la siguiente etapa

La consistencia entre base de datos y originales es tan importante como conservar los archivos. Un archivo comprimido legible no garantiza que la aplicación pueda recuperar una búsqueda, presentar el documento original o respetar sus permisos.

Antes del primer respaldo operativo conviene verificar en un entorno aislado que una inspección fallida impida una captura incorrecta; que un fallo de exportación no produzca una generación aparentemente válida; y que, tras una interrupción, el servicio vuelva a estar disponible (no solo que se haya solicitado su arranque). En una restauración sintética, comprobar la búsqueda OCR, una lectura permitida y otra denegada. Estas son verificaciones propuestas, no incidentes observados ni resultados nuevos.

La protección de las copias y la custodia independiente de las claves forman parte del diseño en preparación. No se publican datos, credenciales, configuraciones internas ni detalles de red.

**Actualización histórica del 31 dic. (superada por el corte del 1 ene.):** [revalidar conectividad y dependencias](../infraestructura/continuidad-red-2026-12-31.md) antes de retomar la preparación de la copia.

**Siguiente:** completar la preparación criptográfica, comprobar captura y recuperación aislada e integrar su supervisión. Vision sigue después del cierre de Document Center, de acuerdo con el Plan Maestro aprobado. El proyecto se mantiene en uso personal; otras formas de acceso requieren validaciones adicionales.
