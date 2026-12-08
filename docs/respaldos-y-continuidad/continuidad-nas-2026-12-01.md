# Continuidad del NAS · despliegue, respaldos y lecciones

[Inicio](../../README.md) · [Control Center](../control-center/control-center.md) · [Respaldos](resultados-de-respaldo.md) · [Hosting](../infraestructura/hosting-web.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

**Corte: 1 de diciembre de 2026.** Después de [recuperar tres servicios tras un fallo de arranque](continuidad-nas-2026-11-30.md), trabajé en tres cosas: reducir la dependencia entre servicios al arrancar, hacer más claro el diagnóstico del panel y comprobar que la nueva versión quedara respaldada.

> **Actualización:** el [corte del 3 de diciembre](continuidad-nas-2026-12-03.md) documenta el reinicio que aquí seguía pendiente y la recuperación por LAN. Los resultados de esta página conservan su fecha.

## Qué quedó funcionando

| Frente | Evidencia | Límite de la prueba |
|---|---|---|
| **Panel privado** | 8/8 comprobaciones visuales, 7/7 archivos del despliegue y 5/5 rutas de la API desde otra red por Tailscale con TLS válido. | Se validó la recarga y la conectividad, no un nuevo arranque físico. La API no permite administrar el NAS. |
| **Monitorización** | En el corte de auditoría: 21/21 servicios operativos, 10 fuentes de telemetría disponibles, 259 métricas catalogadas y 1.751.985 registros históricos. | Son una fotografía del entorno, no una medición de disponibilidad continua. |
| **Backend** | 11/11 archivos cotejados en el SSD y el USB; Windows recibió esa misma generación con SHA-256 coincidente y recibo correlacionado. El paquete contiene 1.740.121 registros. | Se inició la tarea a petición. No equivale a un ciclo iniciado por horario ni a restaurar esta generación. |
| **Hosting** | La copia independiente llegó a Windows y conservaba los 7/7 archivos web del despliegue. Se retiraron solo los temporales tras comprobar el recibo. | No se restauró este paquete. La prueba funcional del sitio de muestra pertenece a un corte anterior. |
| **Recuperación de referencia** | Una generación anterior del backend arrancó en aislamiento desde la copia USB y respondió en 9/9 rutas. | No certifica la recuperación de la nueva generación ni una reconstrucción completa del NAS. |

## Cómo quedó la cadena de verificación

~~~mermaid
flowchart LR
    A["Backend: copia coherente de SQLite"] --> B["SSD: manifiesto verificado"]
    B --> C["USB: copia independiente cotejada"]
    B --> D["Windows: recepción y recibo"]
    C --> E["Correlacionar la misma generación"]
    D --> E
    F["Hosting: archivos del despliegue"] --> G["Paquete web separado"]
    G --> H["Windows: verificar antes de retirar temporales"]
~~~

## Dificultades y decisiones

| Qué falló o podía fallar | Qué cambié | Cómo lo comprobé |
|---|---|---|
| El arranque del servidor web dependía de una interfaz privada aún no disponible. | Probé Nginx sin esa interfaz en aislamiento, mantuve reversión preventiva para la recarga y conservé la reversión manual. | Cancelé la reversión preventiva solo después de validar el acceso externo autorizado y la continuidad de Nextcloud y del portal público. |
| El exportador no podía enlazar el archivo temporal con el destino. | Creé el temporal y medí el espacio libre en el destino real; mantuve la regla de no sobrescribir. | Una segunda ejecución no duplicó el paquete. |
| La automatización de Windows podía quedarse esperando una sesión interactiva. | Ajusté las transferencias para que no dependieran de una consola y separé el resultado del envío de su comprobación. | La tarea de prueba terminó correctamente y los recibos coincidieron. |
| La identidad restringida no logró generar la copia de SQLite mientras estaba activo el registro de escritura. | Separé la copia coherente, a cargo de la identidad propietaria, del empaquetado. No amplié los permisos de producción. | La copia pasó los controles de integridad y viajó a los otros destinos. |
| Dos reportes usaban campos distintos para la misma generación; otra comprobación no encontraba el informe interno. | Cotejé los reportes originales y leí el informe SQLite dentro del archivo recibido. Verifiqué la evidencia sin regenerar ni volver a descargar el respaldo. | Las copias coincidían. El problema estaba en la comprobación, no en los datos respaldados. |

Durante una activación, la verificación productiva no encontró las nuevas reglas a tiempo. Revertí el cambio, conservé el histórico y ajusté la sincronización después del arranque. Así se validaron las 14 reglas nuevas en ese corte. También incorporé recuperación para retiros interrumpidos: una exportación temporal se puede retirar sin borrar el respaldo original, y los residuos de una ejecución fallida se separan de las copias válidas.

## Qué cambió en el aplicativo

El panel ahora distingue un disco con alerta confirmada de otro cuyo diagnóstico SMART no se puede leer. El disco de laboratorio con fallo sigue aislado; la copia del disco USB se verificó por integridad, lo que no certifica su salud física. La vista eléctrica muestra vigencia y decisiones registradas, sin botones de apagado. La vista de Nginx separa pruebas históricas y estado actual, y el inventario de servicios añade búsqueda, filtros y recomendaciones. [Recorrido del aplicativo](../control-center/control-center.md).

## Qué falta comprobar

1. Observar una generación nueva creada por horario con la configuración final y correlacionar sus recibos.
2. Restaurar en aislamiento las nuevas copias del backend y de Hosting, con una prueba funcional por separado.
3. Validar un reinicio completo en una ventana acordada. La recarga con acceso remoto y el ensayo aislado reducen incertidumbre, pero no sustituyen esa prueba.
