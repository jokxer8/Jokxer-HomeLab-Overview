# Continuidad del NAS · qué sobrevivió a un reinicio y a un corte

[Inicio](../../README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Panel](../control-center/control-center.md) · [Respaldos](resultados-de-respaldo.md) · [Corte anterior](continuidad-nas-2026-12-01.md)

**Corte: 3 de diciembre de 2026.** Probé tres cosas por separado: si los servicios volvían tras reiniciar Debian, qué podía hacer la batería ante un corte y cómo recibir respaldos si un cliente perdía acceso a la VPN. El NAS quedó operativo por red local, sin exponer Nextcloud ni el panel al público.

## Resultados y sus límites

| Prueba | Resultado | Lo que no demuestra |
|---|---|---|
| Reinicio controlado de Debian | Nextcloud, el panel HTTPS y la portada pública respondieron. Se verificaron **7/7** archivos del frontend. | No demuestra que un equipo se encienda por sí solo al volver la luz. |
| Recepción de respaldos desde Windows | Se recuperaron **2** generaciones por la LAN autorizada. Al conciliar, **7/7** generaciones del Control Center coincidieron en SSD, USB y Windows. | La tarea se inició a petición. La recepción no sustituye un ciclo por horario ni una restauración funcional. |
| Corte de corriente controlado | La batería mantuvo el equipo encendido durante la prueba; se confirmó el corte y Debian apagó de forma ordenada. | No mide la autonomía total ni garantiza el encendido posterior. |
| Arranque con el reloj interno (RTC) | Arranque desde apagado completo comprobado con el cargador conectado. | Sin cargador no se comprobó. Tampoco se consiguió encender por red desde apagado completo ni al regreso de la corriente en las pruebas realizadas. |
| Continuidad tras recuperar alimentación | **9/9** servicios principales comprobados. Histórico en **3.055.535** registros (+11.100 en esa comparación); cero errores de captura y cero unidades fallidas. | Se compararon conteos, no cada registro. Los nueve servicios forman el alcance de esta prueba y no reemplazan el inventario general. |
| Cliente VPN de Windows | El servicio estaba iniciado, pero el acceso remoto no se recuperó tras reiniciar el cliente. LAN siguió funcionando. | Que el cliente no conecte no indica una caída de Debian, ni se confirmó la causa de fondo. |

## Dificultades y decisiones

- **La copia se creaba, pero no llegaba.** Al depender de una sola ruta, dos generaciones quedaron sin recibo de Windows. Separé la selección del enlace de la verificación de identidad e integridad. Comprobé la recepción por LAN; falta probar la alternativa remota.
- **El servicio web tuvo que dejar de depender de la VPN al arrancar.** Después de los ajustes anteriores, el reinicio mostró que Nginx podía arrancar y servir localmente sin esperar al cliente remoto. El acceso público sigue limitado a la portada.
- **Apagar bien no es lo mismo que poder volver a encender.** Mantengo la protección preventiva activa. La recuperación RTC automática ante cortes quedó deshabilitada: pasó con corriente externa, no con batería. La simulación de políticas (**102/102** pruebas) no cambia el resultado físico.

```mermaid
flowchart LR
    A["El respaldo se genera"] --> B{"Enlace autenticado"}
    B -->|"LAN comprobada"| C["Windows recibe"]
    B -->|"VPN pendiente"| D["Registrar la falta de acceso"]
    C --> E["Cotejar recibo y SHA-256"]
    E --> F["Ensayar restauración por separado"]
```

## Qué sigue

1. Recuperar el acceso autorizado desde Windows fuera de la LAN y comprobarlo de extremo a extremo.
2. Observar un respaldo nuevo iniciado por horario, verificar su llegada e integridad y probar la restauración de las generaciones recientes en aislamiento.
3. Mostrar en el panel por separado: apagado preventivo, retorno de servicios, acceso remoto y fecha del último respaldo verificado.

Los resultados son del corte documentado; no representan comprobación en vivo ni una garantía de disponibilidad.
