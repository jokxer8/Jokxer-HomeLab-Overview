# Recuperar un NAS sin tocar producción

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Respaldos](resultados-de-respaldo.md)

**Corte: 5 de diciembre de 2026, Santo Domingo.** R.15 cerró con limitaciones documentadas. La certificación integrada de R.16 pasó **27/27 comprobaciones** en tres sistemas; el cierre global de R.16 sigue pendiente (**15/16 fases**).

| Sistema | Evidencia del ensayo | Qué no demuestra |
|---|---|---|
| Control Center | 32 comprobaciones aprobadas; se usó una copia conservada en Windows y se verificó su transferencia por SHA-256. | Reconstrucción completa desde un equipo vacío. |
| Hosting | 2 proyectos atendidos por un servidor temporal; 9/9 archivos servidos con el mismo SHA-256, y 2/2 recursos inexistentes rechazados. | Restauración de la configuración original de producción ni revisión visual en navegador. |
| Nextcloud | 131/131 tablas de MariaDB, 36.151 archivos cotejados y 113 enlaces internos verificados. La aplicación recuperada pasó 14/14 comprobaciones y leyó seis archivos de muestra de dos usuarios. | Inicio de sesión interactivo ni lectura individual de todos los archivos desde la aplicación. |

```mermaid
flowchart LR
    A["Copia con manifiesto"] --> B["Comparar integridad"]
    B --> C["Restaurar en aislamiento"]
    C --> D["Probar el servicio recuperado"]
    D --> E["Registrar límites y retirar el laboratorio"]
```

La primera verificación de disponibilidad de MariaDB no permitió continuar. Se repitió en un contenedor temporal, se completó la importación y se cotejaron las tablas. En Nextcloud la prueba funcional se confirmó mediante interfaces de la aplicación, no solo por el estado de sus contenedores. El índice de recuperación cerró con **11/11 referencias verificadas**. Quedan por observar los ciclos externos semanales y por probar la recuperación desde un equipo vacío.
