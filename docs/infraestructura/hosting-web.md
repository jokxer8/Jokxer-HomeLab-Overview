# Hosting web · resultados y límites

## Migración e identidad del portal · 12 de diciembre de 2026

La [portada de la Dra. Mu-Kien Sang Ben](https://mukiensang.com/) pasó a su dominio oficial. El destino que supervisa Control Center se actualizó; en el corte de migración se registró HTTP 200 desde el alojamiento local y desde la ruta pública. También se comprobó la redirección de la variante con «www». El subdominio provisional se retiró.

El monograma MKS se incorporó al encabezado y a la pestaña del navegador. Se generaron seis recursos gráficos y se registraron **11 respuestas HTTP 200** durante su validación (ocho locales y tres públicas). Ante un problema de lectura de los archivos nuevos, se ajustaron sus permisos sin dar permisos de escritura al servidor web. La apariencia se comprobó en escritorio; queda pendiente la revisión móvil. La biblioteca y el portal editorial completo siguen en desarrollo.

**Actualización del 30/11:** [Caso de continuidad](../respaldos-y-continuidad/continuidad-nas-2026-11-30.md).

[Volver al proyecto](../../README.md) · [Resultados de respaldo](../respaldos-y-continuidad/resultados-de-respaldo.md) · [Caso del portal](https://github.com/jokxer8/Portal-Mukien-Sang-Ben-Overview)

## Restauración aislada · 5 de diciembre de 2026

El Control Center y la portada de Mu-kien se sirvieron desde el mismo respaldo en una instancia temporal de Nginx: **2/2 proyectos**, **9/9 archivos con SHA-256 coincidente** y **2/2 recursos inexistentes rechazados**. La prueba no recuperó la configuración productiva ni incluyó una revisión visual en navegador. [Caso de recuperación](../respaldos-y-continuidad/recuperacion-nas-2026-12-05.md#recuperar-un-nas-sin-tocar-producción).

| Hito | Evidencia registrada al 26 de noviembre |
|---|---|
| Sitio de muestra | Nginx sirvió la página en local; se validaron rotación forzada, compresión y continuidad de la bitácora activa. |
| Recuperación | Una instancia aislada devolvió HTTP 200 y el contenido coincidió por SHA-256 con el sitio de muestra. |
| Primer proyecto de terceros | La portada provisional devolvió HTTP 200 por HTTPS con TLS válido; HTML y CSS coincidieron con el origen. |
| Separación | Hosting público por túnel con origen local; nube y datos privados por separado. La actualización del firewall se probó en laboratorio antes de aplicarse sin cambiar las reglas de acceso. |
| Copias | La recepción asistida del archivo integral en Windows coincidió por SHA-256. La retención local no sustituye la copia independiente. |

La portada no es el portal completo. No se ha comprobado restaurar toda la infraestructura desde cero ni recuperar específicamente esta portada. El 27 de noviembre el temporizador registró un disparo automático del respaldo diario y la auditoría reportó que terminó correctamente. No se recalcularon hashes en esa consulta ni se verificó una recepción externa. Las exportaciones semanales se validan por separado.

## Respaldo de la versión revisada · 1 de diciembre de 2026

Verifiqué 7/7 archivos web del despliegue dentro del paquete y confirmé su recepción en Windows. Retiré solo las copias temporales después de cotejar la recepción. No ejecuté una restauración funcional de esta generación. [Cadena y evidencia](../respaldos-y-continuidad/continuidad-nas-2026-12-01.md#cómo-quedó-la-cadena-de-verificación).

## El Control Center no es un sitio público

El [módulo de Hosting del Control Center](../control-center/control-center.md#avance-de-la-fase-850) ya permite revisar sitios y su respuesta en desarrollo. El panel ya sustituyó la página privada de prueba y se sirve por HTTPS privado. La presentación de los recibos del backend en el tablero sigue pendiente. Ninguno de estos cambios modifica el estado ni el acceso público de la portada provisional de la Dra. Mu-kien.
