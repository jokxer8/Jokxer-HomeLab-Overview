# Control Center: de supervisar el NAS a integrar HomeLab

[Inicio](../../README.md) · [Control Center](control-center.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

![Arquitectura conceptual: Control Center conecta la aplicación propia con servicios especializados sin sustituirlos. Los servicios en uso y los de la hoja de ruta aparecen separados.](../../assets/diagramas/control-center-arquitectura-conceptual.svg)

**Decisión publicada el 8 de diciembre de 2026 (UTC).** Jokxer NAS Control Center será la aplicación principal de desarrollo propio. El objetivo pasa de ver el estado de un equipo a reunir, en un solo lugar, el estado, las alertas y la evidencia de los servicios del HomeLab. **Centralizar la información no significa centralizar el control ni sustituir las aplicaciones especializadas.**

## Qué cambia y por qué

Hasta ahora, Control Center ayuda a revisar discos, energía, contenedores, servicios y respaldos desde una interfaz privada de solo lectura. El nuevo enfoque define cómo crecer sin recrear las funciones de otros proyectos: Nextcloud sigue gestionando la nube; File Transfer conserva SFTPGo como motor; y el panel recoge la información que ayude a entender qué está funcionando y qué necesita atención.

La personalización seguirá respetando las licencias y la atribución de cada plataforma. El aporte propio estará en el panel, los colectores, la lectura de estados y alertas y las mejoras documentadas en cada servicio.

## Servicios: estado actual y hoja de ruta

| Servicio | Qué aporta al ecosistema | Estado de este corte |
|---|---|---|
| Nextcloud | Nube privada, sincronización y archivos. | En uso, con información ya visible en el panel; no implica que toda su administración esté integrada. |
| File Transfer | Gestión y transferencia de archivos con acceso por roles. | SFTPGo en uso. Su integración de lectura ya fue comprobada; [histórico específico pendiente](../respaldos-y-continuidad/file-transfer-respaldo-y-telemetria.md). |
| Media Center | Biblioteca y reproducción multimedia. | Desplegado; telemetría y reproducción local comprobadas. Recuperación y acceso externo pendientes. |
| Document Center | Clasificación, consulta y digitalización documental. | Servicio validado localmente para uso personal; integración con el panel pendiente. |
| Bases de datos | Almacenamiento para aplicaciones y proyectos. | [Database Center](../infraestructura/jokxer-database-center.md) conecta los dos motores en su propia consola. Integrado en Control Center; vista validada localmente el 17 dic. Restauración de consola pendiente. |
| Game Library | Catálogo y consulta de la biblioteca de juegos. | En hoja de ruta; no equivale a servidores de juegos. |
| [DNS Shield](../infraestructura/jokxer-dns-shield.md) | Filtrado DNS con excepciones para aplicaciones que lo necesiten. | Operativo en la red doméstica; integración de lectura y redundancia local comprobadas. |
| Security Center | Vista consolidada de señales de seguridad y alertas. | En hoja de ruta como módulo; no sustituye las protecciones ni las alertas existentes. |

**Consolidación final:** se aprobó un selector para supervisar Debian NAS y AnduinOS sin mezclar datos, alertas ni históricos, y ordenar la numeración del menú una vez añadidos los módulos. Ninguno de estos dos cambios está implementado. El diagrama superior conserva el planteamiento conceptual original.

## Evolución aprobada el 29 de diciembre

Vision, Cipher, Game Library, PhoneBox, Pulse, Observer y Companion formarán parte del ecosistema, junto con supervisión independiente y notificaciones. Control Center conserva su papel central de **supervisión de solo lectura**; no almacena ni muestra credenciales, ni sustituye los permisos o interfaces de cada servicio. Revisaremos las alertas existentes antes de crear otra herramienta: la meta es detectar ausencia de señales y notificar fuera del panel, incluso cuando el propio NAS no responda. La mascota puede representar estados agregados de lectura, nunca sustituir alertas. El centro de mando móvil se integra al final. [Secuencia y alcance](../../PLAN-MAESTRO.md#secuencia-vigente-de-desarrollo).

## Cómo se integrará cada servicio

1. **Consultar la fuente:** usar una API o un colector con el acceso mínimo necesario. El servicio conserva sus propios permisos y su interfaz administrativa.
2. **Interpretar el estado:** mostrar qué se observó, cuándo y desde qué fuente. Un dato ausente o vencido se distingue de una falla confirmada.
3. **Validar antes de anunciar:** demostrar qué aparece cuando el servicio responde, cuando no se puede consultar y cuando los datos quedan desactualizados. Una conexión dibujada aquí no cuenta como prueba.

Este corte documenta una decisión de arquitectura. No instala módulos, no cambia fases, no traslada cargas entre equipos ni abre accesos. La [reseña del aplicativo](control-center.md) mantiene separadas la identidad V2, la evidencia operativa y las pruebas pendientes.
