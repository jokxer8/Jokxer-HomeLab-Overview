# Jokxer DNS Shield · Filtrado DNS con respaldo local

[Infraestructura](README.md) · [Plan Maestro](../../PLAN-MAESTRO.md) · [Energía y operación de los dos equipos](energia-dos-equipos-2026-12-10.md)

**Corte:** 10 de diciembre de 2026 · 10:12 p. m. AST (11 de diciembre · 02:12 UTC). **Estado: operativo en la red doméstica; consolidación pendiente.** Jokxer DNS Shield utiliza AdGuard Home. El NAS Debian y AnduinOS ofrecen resolución y filtrado; el router entrega ambas direcciones automáticamente a los clientes domésticos. Se reutilizaron los equipos existentes, sin inversión adicional.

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

## Siguiente paso

**9.1.58 · Consolidar DNS Shield.** Identificar los clientes, comprobar aplicaciones y excepciones, y definir cómo sincronizar políticas entre servidores. Siguen pendientes el acceso administrativo privado definitivo, la personalización, la integración de solo lectura en Control Center y el respaldo con restauración ensayada. La fase no está cerrada.
