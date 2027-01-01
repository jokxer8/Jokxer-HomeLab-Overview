# Cierre de integración local · 1 de enero de 2027

[Inicio](../../README.md) · [Vitrina de aplicaciones](../aplicaciones/README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Pendientes](pendientes-2027-01-01.md)

## Resumen ejecutivo

Tras recuperar la red, se completó la integración local de **Jokxer Document Center** y se amplió la protección de Database Center. La gestión documental ya opera para uso personal con identidad propia, permisos, OCR, búsqueda y supervisión de lectura. La primera copia cifrada de infraestructura se comprobó en ambos destinos y se descifró. Database Center superó tres restauraciones lógicas aisladas; el ciclo v3 y el arranque de CloudBeaver restaurado siguen pendientes.

Control Center integró el centro documental como módulo 16, amplió el 13 y conectó ambos con el panel general, protección, alertas e historial. Se añadieron 17 métricas (685 en total), tres fuentes y doce reglas especializadas. Tras corregir incidencias de recursos estáticos y del contrato del motor histórico, se verificaron seis vistas en escritorio. No se acredita un sistema sin incidencias, una recuperación integral ni el acceso externo actual.

| Área | Estado comprobado | Evidencia de detalle |
|---|---|---|
| Red y servicios | Red local recuperada; 3 reservas, 6 montajes, 18/18 DNS, 10/10 HTTPS y validación funcional reportada | [Incidencia y alcance ya documentados](bitacora-nas-2027-01-01.md) |
| Database Center | 26 generaciones por destino, protección cifrada y restauración lógica de 3 componentes | [Protección de los centros](../respaldos-y-continuidad/proteccion-centros-2027-01-01.md#database-center) |
| Document Center | 1 generación cifrada por destino, inventario 9/9, integridad 8/8; integración local concluida | [Protección de los centros](../respaldos-y-continuidad/proteccion-centros-2027-01-01.md#document-center) |
| Control Center | 685 métricas, 12 nuevas reglas, 6/6 vistas revisadas | [Integración y recuperación](../control-center/integracion-centros-2027-01-01.md) |

## Arquitectura conceptual

```mermaid
flowchart LR
    A["Database Center"] --> B["Colectores de lectura"]
    D["Document Center"] --> B
    A --> E["Respaldos cifrados de infraestructura"]
    D --> E
    E --> F["Inventario y evidencia de integridad"]
    F --> B
    B --> C["Control Center"]
    C --> H["Panel, alertas e historial"]
```

Los servicios conservan sus propios permisos y motores. El panel no administra las bases ni documentos. Las copias actuales protegen configuración y recursos reconstruibles, no datos de usuario; las históricas se conservan y no se consideran conformes automáticamente.

## Próximo frente

**Vision es el siguiente proyecto planificado, no iniciado.** Document Center cierra su implementación local; la restauración funcional aislada, primer ciclo natural de copias e integridad y Tailscale externo quedan registrados como verificaciones pendientes. La nueva optimización de navegación del Control Center se ejecutará únicamente al terminar los servicios previstos. No se modificaron otros planes o configuraciones al documentar este corte.
