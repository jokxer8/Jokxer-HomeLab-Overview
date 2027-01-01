# Protección de Database Center y Document Center · 1 de enero de 2027

[Inicio](../../README.md) · [Aplicaciones](../aplicaciones/README.md) · [Integración de Control Center](../control-center/integracion-centros-2027-01-01.md)

## Política vigente

La protección actual se limita a código, configuración, estructuras vacías y componentes necesarios para reconstruir los servicios. **No es un respaldo de los datos de aplicaciones ni de archivos personales.** Las generaciones históricas anteriores a la política se conservan, sin considerarlas conformes con ella y sin eliminación automática. La futura protección de datos requiere almacenamiento dedicado y decisión de Kelvin.

Tres dimensiones se comprueban por separado: presencia y estructura del paquete; integridad criptográfica; restauración efectiva. Un hash correcto no acredita una restauración; una restauración lógica no acredita el arranque y autenticación del servicio.

## Database Center

| Comprobación del 1 de enero | Resultado | Límite |
|---|---|---|
| Inventario de generaciones | 26 en cada destino, 26 coincidentes: 25 históricas y una cifrada. | Coincidencia de presencia y manifiestos, no hash periódico de todas. |
| Primera generación cifrada | Descifrada desde Windows; 6/6 componentes internos íntegros. | Alcance v2; campos mixtos de CloudBeaver pendientes en esa generación. |
| Restauración PostgreSQL | 77 estructuras de tablas recuperadas, sin filas. | Ensayo lógico aislado, no restaura los documentos. |
| Restauración MariaDB | Recuperación lógica, 7 cuentas/roles, 4 esquemas de sistema, permiso PROXY y ausencia de esquemas de aplicación. | Requirió adaptación para el laboratorio, no certifica recuperación total del entorno. |
| Restauración CloudBeaver | 22 tablas recuperadas: 16 administrativas y 6 operativas vacías; sesiones, tokens, intentos y tareas excluidos. | No se acreditó arranque ni autenticación del portal restaurado. |
| Filtro de contenido mixto | En copia aislada: excluidas una fecha de acceso, tres metadatos transitorios y un contexto de IA; 16 tablas administrativas conservadas y 6 operativas vaciadas. | Corrección comprobada por separado, no se aplicó retroactivamente a la generación v2. |
| Manifiesto v3 | Preparado con sintaxis y reversión. | Primera generación automática v3 no observada. |

Se incorporó el inventario al colector existente. Las pruebas de alteración y permisos inseguros se realizaron en aislamiento. La protección periódica conserva los otros servicios, diferencia generación histórica de cifrada y no transforma un manifiesto externo coincidente en un hash periódico ejecutado. Se preservan todas las generaciones; retención/eliminación automática no autorizada.

## Document Center

La aplicación parte de Paperless-ngx, con Redis dedicado y esquema/usuario separados sobre PostgreSQL compartido con Database Center. El presupuesto de **100 GiB** es una asignación lógica, no cuota efectiva.

| Comprobación | Resultado | Límite |
|---|---|---|
| Primera generación de infraestructura | Local y externa coincidentes; ambas presentes. | Captura manual, no ciclo por horario. |
| Descifrado y contenido | Inventario 9/9; integridad interna 8/8; 50 entradas inspeccionadas. | No restaura datos/documentos ni acredita arranque de Paperless restaurado. |
| Exclusiones | Documentos, media, consumo/exportaciones, datos temporales de Redis, índices y logs excluidos. | El esquema PostgreSQL depende de la copia de Database Center; configuraciones compartidas requieren recuperación controlada. |
| Servicios | 3/3 saludables en la muestra, acceso HTTPS local válido. | HTTP 302 no demuestra autenticación ni acceso desde fuera de casa. |
| Automatización | Temporizador habilitado y verificador central integrado. | Primera ejecución natural y validación periódica local/externa por comprobar. |

La captura anterior de datos quedó deshabilitada y conservada como reversión. El trabajo posterior se ajusta a la política de reconstrucción de infraestructura, sin detener servicios para recopilar datos de usuario.

## Cómo leer los estados

- **Presente y coincidente:** hay generaciones en ambos destinos; no equivale a una comprobación hash reciente.
- **Íntegro y descifrable:** se verificó un paquete concreto; no se extiende a generaciones futuras.
- **Restaurado lógicamente:** se recuperaron estructuras/componentes en un laboratorio; la prueba funcional posterior requiere verificar arranque y operaciones.
- **Desconocido:** no hay medición suficiente, no se presenta como cero ni como fallo confirmado.

No se ejecutaron pruebas ni cambios nuevos para preparar esta documentación.
