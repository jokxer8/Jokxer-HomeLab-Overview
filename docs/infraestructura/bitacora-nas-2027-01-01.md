# Recuperación del HomeLab · continuidad tras cambio de red

[Inicio](../../README.md) · [Infraestructura](README.md) · [Continuidad](../respaldos-y-continuidad/README.md) · [Corte previo](continuidad-red-2026-12-31.md)

**Corte operativo: 1 de enero de 2027.** Tras reemplazar el equipo principal de red, se recuperaron las configuraciones de conectividad y las dependencias de los servicios existentes. El objetivo fue restablecer el funcionamiento sin reconstruir aplicaciones ni reducir controles de seguridad.

| Evidencia | Resultado | Alcance |
|---|---:|---|
| Reservas de red | 3/3 | Identidad de los adaptadores y asignaciones conservadas. |
| Unidades fallidas | 0 en ambos servidores | Estado de systemd observado al final de las comprobaciones. |
| NFS multimedia | 6/6 | Montajes de solo lectura; avisos residuales por revisar. |
| Recepción de respaldos | 14/14 | Copias existentes revalidadas, sin nuevas descargas ni eliminaciones. |
| DNS redundante | 18/18 | Ocho nombres privados y una consulta pública por cada resolutor. |
| HTTPS | 10/10 | Ocho servicios privados en LAN y dos portales públicos respondieron 200/302 con TLS correcto. |
| Revisión funcional | 10/10 | Confirmación del responsable, sin atribuir pruebas no detalladas. |
| Servidor de juego | 2/2 | Conexión local y por túnel de acceso; ambas verificadas desde el entorno doméstico. |
| Energía | 8/8 | Gobernadores de CPU en ahorro; perfil equilibrado y temporizador habilitado. |

## Qué se aprendió

1. **Red antes que software.** Una conexión física floja impidió alcanzar un servidor. Tras recuperar conectividad, se restableció el servicio NFS existente, preservando los permisos de sus seis exportaciones y montajes.
2. **Vigencia de evidencia antes que aparente éxito.** Un recibo antiguo fue rechazado correctamente. Se recuperó el canal automatizado de Windows por LAN y se validaron 14 copias existentes. La huella del nuevo recibo coincidió en ambos extremos y el validador terminó correctamente, sin ampliar la ventana permitida.
3. **Disponibilidad y seguridad son pruebas distintas.** Se comprobaron los dos resolutores, se restauró su uso en el cliente de escritorio y se confirmó que un teléfono recibía los DNS automáticamente. Las respuestas HTTPS y la revisión funcional complementan estas pruebas; no sustituyen una comprobación desde otra red.
4. **Recuperar componentes existentes evita duplicidad.** El servidor de juego volvió a funcionar por sus dos modalidades; se conservó la administración original. La configuración de energía del equipo auxiliar se verificó sin alterar sus ajustes.

## Qué queda por comprobar

Acceso desde una conexión externa real, necesidad y alcance de las rutas de exposición de juego y reglas automáticas de red, advertencias residuales NFS, consumo efectivo y ejecución reciente del temporizador, detalles históricos de una regla de juego y origen independiente de los dos portales públicos. Un portal accesible no demuestra que su tráfico llegue a un servidor concreto. La validación por VPN sigue reservada a fuera de casa.

La revalidación de copias no equivale a restauración íntegra; los ciclos naturales y otros pendientes de continuidad conservan su alcance. Document Center retoma su preparación criptográfica antes de capturar y restaurar. El Plan Maestro no cambia. No se exponen direcciones, reglas concretas, identificadores de cuenta, rutas internas, registros o capturas privadas.
