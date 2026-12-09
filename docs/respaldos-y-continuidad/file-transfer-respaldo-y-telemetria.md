# File Transfer: proteger el servicio y comprobar que informa bien

[Inicio](../../README.md) · [File Transfer](../infraestructura/jokxer-file-transfer.md) · [Control Center](../control-center/enfoque-control-center.md)

**Corte: 8 de diciembre de 2026.** Un respaldo de infraestructura permite reconstruir el servicio; un inventario permite saber qué archivos había. Ninguno equivale a otra copia de toda la biblioteca.

| Entrega | Evidencia | Límite |
|---|---|---|
| Recuperación aislada | Se levantó una instancia de ensayo y respondieron sus dos interfaces. | No valida la recuperación de todo el contenido compartido. |
| Respaldo de infraestructura | Se comprobaron seis archivos de una generación por SHA-256 en dos ubicaciones. La generación de cierre incorporó el colector de File Transfer y sus unidades de programación. | El disparo manual a través del servicio del sistema no demuestra que se haya ejecutado por horario. |
| Inventario e integridad | Se conservó un inventario verificado en ambas ubicaciones y se programó la lectura progresiva de los archivos. | La verificación total del contenido seguía en curso. |
| Vista del Control Center | File Transfer figuró operativo y los nueve colectores del corte estaban disponibles. Tras restaurar la presentación uniforme se verificaron recursos del frontend y telemetría. | No es una serie de disponibilidad ni se probó un histórico específico de File Transfer. |

La versión del motor de respaldo ya incluía parte de la actualización; el instalador inicial se detuvo al esperar otra versión. La comprobación adaptada confirmó los componentes sin duplicarlos. La variante de unidades de almacenamiento diferenciada para File Transfer se revirtió para mantener el mismo patrón visual del tablero; la telemetría permaneció disponible.

**No habilitados:** retención efectiva y purga definitiva. También quedan por observar las primeras ejecuciones programadas, terminar la comprobación progresiva y contar con una copia independiente del contenido masivo. El portal mantiene la descarga nativa; no se presenta como terminada una interfaz avanzada de descarga.
