# Acceso privado · qué se ha validado

**Actualización 1 ene.:** [Recuperación del 1 de enero](../infraestructura/bitacora-nas-2027-01-01.md). Revalidación LAN: 8 portales privados, dos públicos y confirmación funcional del responsable; Windows Tailscale detenido/manual. No hay validación desde otra red. Las pruebas históricas se conservan; no confundir respuesta pública con origen NAS.

[Inicio](../../README.md) · [Corte del 29 de diciembre](../infraestructura/bitacora-nas-2026-12-29.md) · [Conectividad del 9 de diciembre](conectividad-nas-2026-12-09.md)

**Alcance:** síntesis documental al 29 de diciembre de 2026, sin publicar detalles de conexión. Dentro de casa se utiliza la LAN; fuera, una VPN autorizada. Las consolas privadas no se convierten en aplicaciones públicas para facilitar las pruebas.

**Nota histórica (31 dic.):** [revalidación tras cambio de infraestructura](../infraestructura/continuidad-red-2026-12-31.md). Los resultados de esta tabla son históricos, no nuevas pruebas de disponibilidad.

| Componente | Evidencia local / VPN previa | Validación externa real de la configuración vigente |
|---|---|---|
| NAS y Control Center | Pruebas LAN y VPN controladas; prueba externa histórica del 1 dic. del panel | Pendiente de repetir tras cambios posteriores |
| Cloud | LAN y VPN controladas; acceso externo histórico del 1 dic. | Pendiente de repetir tras cambios posteriores |
| File Transfer · administración y gestión | Entradas HTTPS LAN/VPN en controles del 9 y 12 dic. | Pendiente de prueba por rol; transferencia externa autenticada de muestra no equivale a VPN |
| Database Center | Consola HTTPS en LAN/VPN; telemetría del panel validada localmente | Pendiente |
| DNS Shield | Redundancia local y resolución coherente; Split DNS controlado dentro del hogar | Pendiente |
| Media Center | Reproducción y panel de escritorio verificados localmente | Pendiente |
| Document Center | Acceso privado local; lectura, escritura e importación comprobadas en laboratorio | Pendiente |
| AnduinOS | SSH y conectividad local; participa en DNS/media | Configuración VPN por rectificar y prueba externa pendiente |
| Vision, Cipher, Game Library, PhoneBox, Pulse, Observer, supervisión independiente, Companion y ecosistema móvil | Planificados; no se acredita configuración ni acceso | Validar por servicio y cliente autorizado cuando se implementen |

En los controles del 12 dic. el cliente seguía dentro de la red doméstica. Un servicio preparado para la VPN no se considera validado externamente por ese solo hecho. Los sitios publicados para visitantes tienen su propia política de exposición; su disponibilidad no certifica la VPN. No se divulgaron información de conexión, reglas de red ni registros internos.
