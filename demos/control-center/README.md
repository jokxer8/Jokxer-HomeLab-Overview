# NAS Control Center · Demostración

[Volver al caso técnico](../../docs/control-center/control-center.md) · [Ver el código de la demo](index.html)

Esta muestra permite explorar una decisión del panel: **una falla confirmada requiere una respuesta distinta a la ausencia de datos**. Los servicios y resultados que verás son ficticios. No representa el estado actual del laboratorio.

## Cómo probarla

1. Abre [index.html](index.html) en GitHub y usa el botón de descarga del archivo (flecha hacia abajo).
2. Abre el archivo descargado en tu navegador. GitHub muestra el código del HTML; la interacción funciona al abrir el archivo.
3. Filtra por **Operativo**, **Falla confirmada** y **Sin datos**. Cada opción muestra un servicio, su señal y una decisión. **Todos** restablece los tres casos.

| Estado simulado | Señal | Primera decisión |
|---|---|---|
| Operativo | La nube respondió a la comprobación. | Mantener el seguimiento; comprobar la recuperación por separado. |
| Falla confirmada | El respaldo programado terminó con error. | Consultar el registro y localizar la última copia válida. |
| Sin datos | No llegó una lectura reciente del colector multimedia. | Comprobar el colector antes de declarar una caída. |

## Implementación y límites

Un archivo HTML con CSS y JavaScript, sin dependencias ni instalación. El filtro actualiza los resultados visibles y anuncia el recuento. No hay credenciales, rutas privadas, conexión al NAS ni solicitudes externas. Esta demostración no mide disponibilidad ni comprueba respaldos reales.

## Prueba reproducible sin dependencias

Con Node.js instalado, abre esta carpeta y ejecuta:

```bash
node --test verifica-demo.test.mjs
```

La [prueba](verifica-demo.test.mjs) lee el HTML publicado y ejecuta su JavaScript contra un DOM simulado. Comprueba la vista inicial, los tres filtros y cómo se restablecen. También comprueba el recuento accesible, la indicación de datos ficticios y la política que bloquea conexiones. Pasaron cinco pruebas. Queda pendiente comprobar la presentación en un navegador, tanto en escritorio como en móvil.
