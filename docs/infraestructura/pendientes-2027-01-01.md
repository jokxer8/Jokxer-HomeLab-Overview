# Incidencias y verificaciones pendientes · 1 de enero de 2027

[Inicio](../../README.md) · [Corte de integración](bitacora-integracion-2027-01-01.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

El estado de cada caso se conserva abierto hasta obtener la evidencia indicada. Las prioridades orientan revisión, no autorizan modificar infraestructura ni adelantar fases. Esta lista no reabre los controles ya superados.

| Prioridad de revisión | Pendiente | Origen / condición de cierre |
|---|---|---|
| Alta | Acceso externo real por Tailscale | Tras sustitución de red: una conexión física externa autorizada, por servicio y con autenticación según corresponda. |
| Alta | Respaldo Database Center v3 automático | Observar una generación por horario, manifiesto v3, coincidencia, integridad y alcance; no inferirlo del temporizador. |
| Alta | Respaldo Document Center automático | Nueva generación por horario, alcance de infraestructura, identificación local/externa e integridad. |
| Alta | Integridad periódica local y externa | Evidencia fresca, generación exacta; diferenciar manifiesto de hash. |
| Alta | Recuperación integral de CloudBeaver | Restauración lógica ya probada; arranque y acceso funcional en entorno aislado pendientes. |
| Alta | Recuperación de Document Center | Reconstruir infraestructura sin documentos de usuario y comprobar con datos ficticios creados tras restauración. |
| Alta | Exportación Control Center | Registrar fallo y salida correcta del flujo de exportación, conservar historial. |
| Alta | Salud física de disco | Revisión del hallazgo de almacenamiento sin escribir ni cambiar configuración por esta auditoría. |
| Media | Evidencias tradicionales de integridad antiguas | Renovar por el ciclo autorizado, no cambiar umbrales. |
| Media | Desgaste de batería | Evaluar medición y política existente; no sustituir hardware ni cambiar energía. |
| Media | Avisos residuales de NFS | Revisar causa y persistencia sin confundir aviso con funcionamiento correcto de los seis montajes. |
| Media | UPnP y reenvío de Luanti | Evaluar necesidad real y alternativa Playit; puerto externo histórico aún sin acreditación. |
| Media | Consumo energético real | Medir consumo y última ejecución efectiva del temporizador de pantalla, no inferirlo del perfil balanced. |
| Media | Origen real de portales públicos | Identificar origen de servicio de forma independiente; HTTPS público no demuestra origen del NAS. |
| Baja | Gráfico secundario del procesador | Medición válida visible, distinta de las series del motor histórico. |
| Baja | Etiquetas técnicas sin traducción | Confirmar presentación en español sin sustituir identificadores de contrato. |
| Fase final | Navegación por pestañas | Después de todos los servicios, aplicar criterios del Plan Maestro, con pruebas funcionales, visuales y usabilidad. |
| Diferido | Copias de datos de aplicaciones y usuario | Solo cuando exista disco dedicado y autorización; mantener histórico sin borrar. |

Document Center tiene integración local completada; las comprobaciones transversales subsisten. Vision es el siguiente proyecto, no está iniciado.
