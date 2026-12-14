# Jokxer HomeLab · Corte del 14 de diciembre de 2026

## 13 de diciembre · DNS Shield en Control Center

Se cerró el paso 9.1.70: los dos motores operaban, la vista consolidada de lectura presentó telemetría de ambos (2/2) y las 10 reglas de supervisión del corte estaban en estado normal. Se desplegó y aprobó visualmente el encabezado actualizado en escritorio. Estas comprobaciones no equivalen a validar el acceso desde otra red, la vista móvil, la escritura administrativa ni la restauración desde todos los respaldos.

## 14 de diciembre · Jokxer Media Center, piloto en pausa

Debian almacena los medios; AnduinOS ejecuta Jellyfin y consulta la biblioteca del piloto por NFS de solo lectura. Se confirmó decodificación sin errores de la muestra analizada, pero falló la reproducción del nuevo concierto en Brave. Decodificar un segmento y entregarlo al navegador son dos comprobaciones distintas.

La lectura NFS rondó **8,5 MB/s**. En una muestra local de 15 paquetes por destino, la latencia media fue **7,94 ms al router** y **151,27 ms al NAS**, sin pérdida en esa muestra. La diferencia orienta el diagnóstico al trayecto entre equipos; no demuestra la causa ni mide la velocidad de Internet. Se corrigieron las etiquetas de artista de 45 archivos, pero las portadas y la actualización del catálogo requieren verificación.

**Punto de reanudación:** aislar el tramo de red antes de cambiar configuración; después comprobar reproducción real, metadatos, permisos y rendimiento. No se aprueba aún la integración de Jellyfin en Control Center.

## Continuidad y decisión

R.16 sigue abierta. Se conservan los respaldos y protecciones existentes, sin declarar restauraciones nuevas. El corte no reordena el Plan Maestro ni modifica la infraestructura.
