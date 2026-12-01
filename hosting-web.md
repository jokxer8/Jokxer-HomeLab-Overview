# Hosting web · resultados y límites

**Actualización del 30/11:** [Caso de continuidad](continuidad-nas-2026-11-30.md).

[Volver al proyecto](README.md) · [Resultados de respaldo](resultados-de-respaldo.md) · [Caso del portal](https://github.com/jokxer8/Portal-Mukien-Sang-Ben-Overview)

| Hito | Evidencia registrada al 26 de noviembre |
|---|---|
| Sitio de muestra | Nginx sirvió la página en local; se validaron rotación forzada, compresión y continuidad de la bitácora activa. |
| Recuperación | Una instancia aislada devolvió HTTP 200 y el contenido coincidió por SHA-256 con el sitio de muestra. |
| Primer proyecto de terceros | La [portada provisional](https://mukien.jokxer.dev/) devolvió HTTP 200 por HTTPS con TLS válido; HTML y CSS coincidieron con el origen. |
| Separación | Hosting público por túnel con origen local; nube y datos privados por separado. La actualización del firewall se probó en laboratorio antes de aplicarse sin cambiar las reglas de acceso. |
| Copias | La recepción asistida del archivo integral en Windows coincidió por SHA-256. La retención local no sustituye la copia independiente. |

La portada no es el portal completo. No se ha comprobado restaurar toda la infraestructura desde cero ni recuperar específicamente esta portada. El 27 de noviembre el temporizador registró un disparo automático del respaldo diario y la auditoría reportó que terminó correctamente. No se recalcularon hashes en esa consulta ni se verificó una recepción externa. Las exportaciones semanales se validan por separado.

## Respaldo de la versión revisada · 1 de diciembre de 2026

Verifiqué 7/7 archivos web del despliegue dentro del paquete y confirmé su recepción en Windows. Retiré solo las copias temporales después de cotejar la recepción. No ejecuté una restauración funcional de esta generación. [Cadena y evidencia](continuidad-nas-2026-12-01.md#cómo-quedó-la-cadena-de-verificación).

## El Control Center no es un sitio público

El [módulo de Hosting del Control Center](control-center.md#avance-de-la-fase-850) ya permite revisar sitios y su respuesta en desarrollo. El panel ya sustituyó la página privada de prueba y se sirve por HTTPS privado. La presentación de los recibos del backend en el tablero sigue pendiente. Ninguno de estos cambios modifica el estado ni el acceso público de la portada provisional de la Dra. Mu-kien.
