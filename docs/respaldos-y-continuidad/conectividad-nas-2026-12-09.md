# Conectividad privada: los mismos portales dentro y fuera de casa

**Seguimiento 29 dic.:** [validación por equipo y servicio](acceso-privado-2026-12-29.md). El ensayo del 12 dic. se hizo dentro de casa, no en una conexión externa.

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Respaldos y continuidad](README.md)

**Corte: 9 de diciembre de 2026, 11:35 p. m. (Santo Domingo).** El cierre de conectividad completó **8 de 8 actividades**. La recuperación general **R.16 sigue abierta**.

## Problema y solución

Jokxer Cloud y Database Center abrían por Tailscale, pero no desde la red doméstica. En Windows aún quedaban entradas que enviaban esos dos portales a una solución temporal para el acceso remoto. Se corrigió la resolución local, se recuperó Tailscale en Windows sin reinstalarlo y se retiraron la redirección transitoria, los puntos de escucha adicionales y la regla temporal asociada.

El resultado mantiene la decisión del proyecto: **red local directa dentro de casa; Tailscale activado manualmente en Windows fuera de casa**. Se usan los mismos nombres en ambas modalidades, sin publicar los portales privados.

## Qué se comprobó

| Portal | HTTPS final en red local desde Windows |
|---|---:|
| NAS Control Center | 200 |
| File Transfer · administración | 302 |
| File Transfer · gestor | 302 |
| Database Center | 200 |
| Jokxer Cloud | 302 |

Los cinco certificados validaron correctamente. Los 302 son redirecciones esperadas en la entrada; esta comprobación final no certifica la autenticación, la sincronización ni una transferencia. La validación de la ruta privada mediante Tailscale ocurrió **antes** de retirar los elementos temporales, sin cambiar a otra red física. El acceso externo probado más temprano se registra como antecedente; no hubo una nueva prueba externa posterior a la limpieza.

## File Transfer: sesión del gestor

Se reemplazó KeepAlive V1, que ocultaba errores de las solicitudes, por **Jokxer KeepAlive V2** para la sesión del gestor. La comprobación inicial registró una solicitud autenticada satisfactoria. La duración sostenida de la sesión sigue en observación; no se declara resuelto el cierre por inactividad en todos los escenarios.

## Qué queda y dónde retomar

- Confirmar acceso desde otra red física con la configuración final cuando vuelva a usarse fuera de casa.
- Verificar que las configuraciones nuevas de Nginx persisten tras un reinicio programado, sin tomar la recarga como prueba de reinicio.
- Mantener abiertos la restauración de CloudBeaver, la prueba específica de la vista de Database Center, el seguimiento de respaldos y la observación prolongada de la sesión del gestor.
- **Siguiente actividad aprobada: Jokxer DNS Shield, paso 9.1.1.** Inspección del DNS existente, antes de instalar AdGuard Home en Debian. No se ha iniciado según este corte. El orden del Plan Maestro no cambia.
