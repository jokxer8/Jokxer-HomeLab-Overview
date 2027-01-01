# Integración de Database Center y Document Center · 1 de enero de 2027

[Inicio](../../README.md) · [Aplicaciones](../aplicaciones/README.md) · [Protección de los centros](../respaldos-y-continuidad/proteccion-centros-2027-01-01.md)

El Control Center es una aplicación propia de supervisión, no una sustitución de los motores de código abierto. La nueva entrega integra Database Center y Document Center con el mismo sistema de lectura, historial, alertas y protección de datos de infraestructura.

## Qué cambió

| Módulo | Mejora acreditada |
|---|---|
| 01 · Panel general | Resumen de protección y estado de los componentes. |
| 09 · Respaldos y recuperación | Inventario de los dos centros: presencia, coincidencia, alcance, integridad y prueba de restauración diferenciados. |
| 10 · Alertas | 12 reglas especializadas incorporadas; severidades normal, advertencia, crítica y desconocida, con estabilización existente. |
| 11 · Historial | 17 métricas nuevas; catálogo de 668 a 685, con tres nuevas fuentes de observabilidad. |
| 13 · Centro de bases de datos | Telemetría de motores, recursos, almacenamiento e inventario de respaldos. |
| 16 · Centro documental | Vista nueva de servicios, disponibilidad, presupuesto, ocupación, respaldo y seguridad. |

La integración de Docker preservó servicios existentes e identificó los componentes esenciales sin contar dos veces el PostgreSQL compartido.

## Evidencia y alcance

- **Frontend:** compilación TypeScript y Vite superada, ocho artefactos cotejados; una advertencia de tamaño de bloque, cero errores de compilación. La primera comprobación por HTTPS falló en cinco recursos aunque las huellas en disco coincidían. Se corrigió la lectura de recursos estáticos y se recuperaron los cinco sin modificar la lógica visual ni reiniciar Nginx.
- **Backend y alertas:** 12/12 reglas incorporadas y 161 previas equivalentes en el ensayo; **173 reglas registradas**. En el corte había 171 estados de alerta y 173 registros de estabilización; no implica que todas estén normales o evaluadas. Las dos nuevas categorías se agregaron sin eliminar las anteriores.
- **Historial:** se ensayó la migración SQLite con una copia, se detectó un fallo de representación de filas y se revirtió la primera transacción. La nueva ejecución controlada conservó 20.662.999 muestras, 668 métricas previas, 308.969 agregados y los registros históricos del corte. El esquema y servicio se comprobaron por separado y el resultado final incorporó las 17 métricas, 685 en total. Una comprobación posterior tuvo que distinguir la configuración de la sesión SQLite de una pérdida de datos; no se repitió la migración. Las mediciones ausentes, vencidas o no comprobadas permanecen desconocidas.
- **Observación posterior:** 11 ciclos registrados con cero errores de captura, alertas o mantenimiento. Una consulta individual devolvió 404; no se interpretó como fallo del colector. La inspección visual cubrió **6/6 módulos** en escritorio. No equivale a una auditoría de todos los dispositivos, una certificación de acceso remoto o un ciclo natural de respaldo.

Las comprobaciones de disponibilidad HTTPS son distintas de un inicio de sesión autorizado. Los datos compartidos, como memoria de PostgreSQL, no se suman a los recursos dedicados de Document Center.

## Incidencias y próximos pasos

La exportación del Control Center sigue pendiente; el motor histórico recuperó su operación, pero un gráfico secundario de procesador no muestra mediciones. Hay etiquetas técnicas pendientes de traducción y evidencias de integridad tradicionales desactualizadas. Se conservan hallazgos de almacenamiento y batería para revisarlos por separado.

La futura mejora de pestañas horizontales, aprobada para consolidación integral, está descrita en el [Plan Maestro](../../PLAN-MAESTRO.md#optimización-final-de-navegación-del-control-center). No forma parte de esta implementación y no se ha ejecutado.

Document Center cierra su integración local; Vision es el siguiente frente aprobado, no iniciado. Permanecen pendientes los ciclos naturales, recuperación funcional completa y verificación remota. [Registro de pendientes](../infraestructura/pendientes-2027-01-01.md).
