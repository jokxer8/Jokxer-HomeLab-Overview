# Recuperar un NAS después de un arranque fallido

[Inicio](../../README.md) · [Control Center](../control-center/control-center.md) · [Resultados de respaldo](resultados-de-respaldo.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

**Caso real · 30 de noviembre de 2026.** Registro de un corte operativo, no un monitor en vivo. La arquitectura pública omite direcciones privadas, registros crudos y material de autenticación.

![Flujo de evidencia: recuperar el acceso, confirmar la alerta del disco, cotejar las copias y probar la restauración.](../../assets/diagramas/continuidad-nas.svg)

## Del despliegue a la recuperación

El Control Center sustituyó una página de prueba privada y pasó a servirse directamente desde Debian, sin depender del entorno de desarrollo de Windows. El panel reúne 11 vistas iniciales y usa una API de solo lectura. Se comprobaron **5/5 rutas** por HTTPS privado en el despliegue. La validación por VPN ocurrió desde la red doméstica; falta probarla desde otra conexión.

Después de un apagado de causa no comprobada, el panel, Nextcloud y un sitio público dejaron de responder. No eran tres averías independientes: el servidor web intentó usar la dirección de la red privada antes de que estuviera disponible. Los servicios se recuperaron cuando la red estuvo lista. Configuré una espera explícita y reintentos en el arranque, y volví a comprobar los tres servicios. **Esa comprobación no incluyó otro reinicio.**

Para la entrega optimicé el logotipo, eliminé indicadores repetidos y separé la carga de módulos especializados. La compilación total bajó de **1.925,23 a 1.098,02 KiB (42,97 %)**. No fue una reducción del JavaScript total, que subió ligeramente, ni una medición del tiempo de carga.

## Lo que cambió en la operación

| Señal inicial | Corrección | Resultado observado y límite |
|---|---|---|
| El disco de laboratorio decía SMART «PASSED», pero presentaba sectores pendientes y autopruebas fallidas. | Revisé dependencias, aislé el volumen y adapté el colector y las reglas de alerta. | **11 pruebas del colector y 13 de reglas aprobadas**, en suites distintas. El incidente real quedó crítico y confirmado en el histórico. Otro disco sin lectura suficiente se muestra como no evaluado. |
| El resumen del respaldo mostraba éxito aunque no constaba inicio. | Contrasté el diario, hora de ejecución, generación y checksum en lugar de usar solo el estado de la tarea. | El proceso de Hosting no había arrancado en ese intento por una dependencia. Después se verificó una generación inspeccionada en el NAS y Windows con el mismo SHA-256. |
| Un archivo de respaldo no era suficiente para probar el alcance ni el contenido. | Añadí inspección antes de exportar y antes de preparar transferencia. Separé las copias de Hosting del respaldo del backend. | **8/8 pruebas** para el filtro de Hosting. Recepción comprobada para la copia autorizada; queda ensayar su restauración funcional. |
| La restauración del backend respondió por HTTP, pero el mantenimiento histórico falló en el primer ensayo. | Preparé el modo de diario WAL en la copia de SQLite destinada a la prueba, no en el respaldo original. | **167/167 archivos**, **126/126 módulos** y **9/9 tablas** en revisión estática; **9/9 rutas HTTP** y mantenimiento sin errores observados en el ensayo funcional aislado. No se sustituyó ni reinició el backend productivo. |
| Un paquete ya recibido no necesitaba quedarse indefinidamente en el área de transferencia. | Verifiqué copias y recibos, y separé el historial de la disponibilidad actual. | **3/3 paquetes y 36/36 archivos internos** correlacionados antes del retiro controlado. Después quedaron **2 exportaciones activas y 1 histórica**, sin borrado de respaldos originales. |
| Las tareas de respaldo abrían ventanas durante el trabajo. | Migré tareas Windows a un lanzador silencioso con registros y códigos de salida. | Transferencia de evidencia comprobada; las tareas aún usan una sesión iniciada. La prueba integral del backend revalidó tres paquetes existentes y su recibo, no tres descargas nuevas. |
| El apagado anterior dejó dudas sobre recuperación eléctrica. | Configuré apagado preventivo y encendido por red en el sistema operativo. | **66/66 casos automatizados** de protección energética. No se probó físicamente el apagado, el arranque al retornar la corriente ni el encendido desde otro equipo. |

## En palabras simples

**¿Por qué?** Porque «activo» o «correcto» puede describir un temporizador, un sensor o un código de salida, no todo el servicio.

**¿Para qué?** Para distinguir una alarma real, una lectura que falta, una copia íntegra y una recuperación que ya funciona.

**¿Cómo?** Para cada incidente, registra qué se esperaba, qué falló, la corrección y la comprobación posterior. En un respaldo separa generación, inspección, recepción y restauración.

**¿Cuándo usarlo?** Después de un fallo de arranque, un cambio de dependencias o una modificación del proceso de respaldo. Si todavía no puedes observar el resultado, déjalo como pendiente.

## Qué sigue

Probar un arranque controlado con recuperación de los servicios, el acceso privado desde otra conexión e integración de recibos del backend en el tablero. Verificar ciclos naturales por etapa. Repetir una restauración desde copia externa del backend y ensayar Hosting desde la nueva generación; la prueba ya hecha del backend fue aislada en el host existente, no desde un equipo vacío.

[Ver el detalle de los respaldos y sus límites](resultados-de-respaldo.md).
