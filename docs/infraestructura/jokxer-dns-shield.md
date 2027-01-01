# Jokxer DNS Shield · Filtrado DNS con respaldo local

**1 ene.:** 18/18 consultas directas a ambos resolutores (ocho nombres privados y uno público por servidor), DNS restaurado en Nitro, iPhone con configuración automática anunciada por DHCP. Esta prueba no acredita conmutación por caída, filtrado de todas las apps ni VPN externa. [Recuperación del 1 de enero](bitacora-nas-2027-01-01.md).

[Infraestructura](README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Energía y operación de los dos equipos](energia-dos-equipos-2026-12-10.md)

**Corte actualizado:** la supervisión de lectura fue integrada y validada en escritorio el 14 dic. (9.1.70). El 18 dic. se comprobó la resolución coherente de ocho nombres privados en ambos resolutores y TCP de Document Center desde la LAN. No se acredita validación externa, móvil o restauración funcional del secundario. [Corte del 29 de diciembre](bitacora-nas-2026-12-29.md). El detalle que sigue conserva los hitos anteriores.

## En palabras simples

- **¿Por qué?** Si un solo equipo responde las consultas DNS, al detenerlo los dispositivos pueden quedar sin encontrar los sitios aunque su conexión siga activa.
- **¿Para qué?** Para disponer de un segundo servidor que resuelva y filtre cuando el primero no responde, sin usar un resolver externo sin filtrar como DNS alternativo del cliente.
- **¿Cómo?** Primero se confirmó la respuesta de cada servidor por separado. Luego se detuvo solo el servicio DNS del NAS, se comprobó el segundo servidor y se restauró el primero. Por último, se entregaron ambos por DHCP y se comprobaron equipos reales.
- **¿Cuándo usarlo?** Cuando necesitas reducir la dependencia de un único equipo y puedes comprobar que tu segundo servidor sigue funcionando por sí solo. Si fallan ambos equipos o el router, esta medida no los sustituye.

```mermaid
flowchart LR
    R["Router: entrega ambos DNS"] --> C["Dispositivos de casa"]
    C --> P["NAS Debian: DNS primario"]
    C --> S["AnduinOS: DNS secundario"]
    P --> F["Resolución cifrada hacia el proveedor"]
    S --> F
```

## Qué se comprobó

| Prueba | Resultado observado | Límite |
|---|---|---|
| Prueba del resolver inicial | 10/10 dominios legítimos resolvieron y 2/2 dominios publicitarios se bloquearon. | Resolución DNS, no todas las funciones de esas aplicaciones. |
| Ambos servidores por separado | Cada equipo resolvió 6/6 dominios legítimos, bloqueó 2/2 de prueba y respondió por TCP. | Muestra dirigida, no equivalencia completa de políticas. |
| DNS del NAS detenido a propósito | El segundo equipo respondió por UDP y TCP y mantuvo el bloqueo de muestra. El primario volvió a responder al final. | Consulta directa al secundario; no se midió tiempo de conmutación automática en cada cliente ni una caída simultánea. |
| Configuración automática | Windows recibió ambas direcciones y se confirmó DNS automático en iPhone; se observaron consultas de varios clientes domésticos. | No se revisaron todos los dispositivos, rutas alternativas IPv6 o DNS propio de cada aplicación. |
| Panel durante la validación | 6.535 consultas, 232 bloqueadas (3,6 %) y 55 ms de procesamiento medio. | Lectura puntual, no tasa típica, latencia de navegación ni ahorro medido. |

## Qué cambió cuando algo no encajó

El comprobador del panel no reflejó bien una excepción individual. Se resolvió la duda consultando el DNS desde el cliente: la excepción permitió solo el dominio de prueba y retirarla restableció el bloqueo. En el servidor secundario, ajustar la propiedad y los permisos de los directorios persistentes permitió iniciar el contenedor sin ampliar sus privilegios.

Se conserva un filtrado deliberadamente moderado: **si una aplicación necesaria falla, se comprueba primero la causa y se prefiere una excepción específica**. El filtrado por DNS no inspecciona el contenido de una página ni promete quitar publicidad que usa el mismo dominio que contenido legítimo.

## De dos motores DNS a un panel propio

**Corte del 12 de diciembre de 2026.** AdGuard Home sigue resolviendo y filtrando en los dos equipos. Jokxer DNS Shield añade una interfaz propia para entender qué está haciendo cada servidor. La vista de supervisión tiene datos reales y se comprobó en escritorio; la interfaz definitiva todavía no está desplegada.

```mermaid
flowchart LR
    D["Dispositivos de casa"] --> P["Debian NAS · primario"]
    D --> S["AnduinOS · secundario"]
    P -. telemetría .-> A["API privada de supervisión"]
    S -. telemetría .-> A
    A --> U["Panel propio · individual o consolidado"]
```

La resolución cotidiana usa los dos motores, no el panel. La interfaz reúne nueve módulos: resumen, infraestructura, estadísticas, dispositivos, filtrado y excepciones, dominios privados, consultas, rendimiento y administración. Esta última sección muestra información; las operaciones de escritura aún no se habilitan.

### Evidencia del corte

| Avance | Evidencia | Qué no demuestra |
|---|---|---|
| Resolución pública y privada | Cuatro comprobaciones correctas tras resolver una dependencia circular en consultas inversas del secundario. | No mide la conmutación de todos los clientes. |
| Recuperación de DNS | Cuatro paquetes de infraestructura y datos protegidos, con integridad revisada. El primario restaurado en laboratorio resolvió un dominio permitido y repitió el bloqueo de muestra. | En el secundario se comprobó la estructura y extracción, no su arranque desde el respaldo. |
| Supervisión de dos equipos | 2/2 fuentes con telemetría; selección individual y comparación consolidada. | Es evidencia de una sesión, no un indicador de disponibilidad histórica. |
| Autenticación | 13/13 comprobaciones aisladas del motor de sesiones. Las consultas automáticas ya no prolongan la sesión del usuario. | No sustituye la validación del proxy HTTPS ni la prueba desde una red externa. |
| Identidad visual | Marca vectorial compartida por panel, acceso e icono de pestaña; indicadores con contexto, encabezado compacto y comparación de servidores. | Queda pendiente revisar la vista móvil y completar la revisión gráfica comparativa. |

### Qué cambió en la compilación

Las vistas y los gráficos pesados se cargan cuando se necesitan. La comparación corresponde a archivos generados por la compilación, no a una prueba de velocidad en el navegador.

| Indicador | Antes | Después |
|---|---:|---:|
| JavaScript principal | 776,20 kB | 242,80 kB |
| JavaScript principal comprimido (gzip) | 221,88 kB | 77,35 kB |
| Paquete JavaScript de mayor tamaño | 776,20 kB | 393,88 kB |
| Avisos de tamaño de paquetes | 1 | 0 |

**68,72 % menos en el archivo JavaScript principal**, no en el peso total de la aplicación.

## Siguiente paso

Completar la validación del motor administrativo antes de conectar los controles de escritura. Después quedan el proxy y despliegue definitivos de la interfaz, su integración con Control Center, la revisión móvil y la comprobación de acceso remoto desde otra red física. El acceso privado al motor AdGuard Home ya se probó por HTTPS; ese acceso no equivale a desplegar la interfaz nueva.

Los respaldos existentes siguen activos. La restauración funcional del secundario y la revisión integral de recuperación, automatización y retención se registran para el cierre; R.16 no se da por cerrada.
