# Jokxer HomeLab · Evolución del laboratorio al 29 de diciembre de 2026

[Inicio](../../README.md) · [Infraestructura](README.md) · [Demo Control Center](../../demos/control-center/README.md) · [Plan Maestro](../../PLAN-MAESTRO.md)

**Complemento de la tarde:** [validación de escritura e importación de Document Center](document-center-validacion-2026-12-29.md). Las cifras de nueve documentos y 27 artefactos corresponden al corte anterior, no al inventario final.

## Qué avanzó y cómo lo comprobé

Este corte reúne resultados de desarrollo y pruebas efectuadas en el laboratorio entre el 18 y el 29 de diciembre. Los resultados no son un tablero en tiempo real; cada uno corresponde a escenarios concretos.

| Frente | Resultado verificable | Qué falta |
|---|---|---|
| **Media Center** | La vista de supervisión en Control Center distinguió actividad real, con una sesión y una reproducción. El despliegue pasó 6/6 comprobaciones HTTPS, 4/4 de integridad de recursos y 12/12 de revisión visual en escritorio el 18 dic. | Otra red, móvil, recuperación y pruebas sostenidas |
| **Document Center** | Paperless-ngx desplegado con una base de datos separada en PostgreSQL y caché Redis dedicada. Registro y acceso administrativo privado validados el 27 dic. El 29 dic., nueve documentos ficticios y 27 artefactos conservados durante pruebas de búsqueda y permisos. | Escritura y modificación, administración de permisos, integración con el panel y recuperación |
| **Búsqueda documental** | 92/92 consultas evaluadas, incluyendo tres entradas inválidas correctamente rechazadas; 172 controles históricos y 141 de cierre. | Corpus de nueve documentos, consultas secuenciales; no prueba de carga ni certificación general |
| **Aislamiento documental** | 144 solicitudes de lectura: 48 autorizadas y 96 rechazadas según la matriz. 326 comprobaciones; integridad de 27 archivos, servicios saludables y cuentas temporales desactivadas. | Pruebas de escritura, validación integral y otro contexto de acceso |
| **Red y DNS** | Ocho nombres privados con resolución coherente en ambos resolutores (18 dic.); pruebas de Ethernet y retorno de conectividad de los dos servidores después de reinicios (29 dic.). | Persistencia completa, estabilidad y verificación individual de los servicios |
| **Continuidad de desarrollo** | Fuentes propias y recursos de reconstrucción separados en repositorio privado, con manifiestos de integridad; personalización de transferencia reconstruida en copia aislada. | Cotejo con despliegues vigentes y restauración integral |

## Buenas prácticas que guían el proyecto

Una aplicación que responde en la red local no necesariamente está disponible cuando salimos de casa. El método distingue la infraestructura configurada, la prueba local, una prueba VPN dentro del hogar y una prueba desde una red realmente externa. Las pruebas históricas de salida externa de Control Center y Cloud del 1 dic. se preservan; la prueba de la configuración actual desde otra red sigue pendiente. Los cinco portales privados respondieron en las comprobaciones de 9 y 12 dic., pero eso no demuestra sesión autenticada en todos ni una nueva prueba fuera de casa.

La transferencia externa autenticada de una muestra es una prueba distinta de acceso VPN a un portal administrativo. La resolución coherente de ocho nombres privados desde ambos DNS tampoco prueba el alcance remoto de todas las aplicaciones.

Para cerrar una validación remota, se verifica el canal autorizado, la resolución, TLS, autenticación, permisos y una operación representativa. Se documentan los resultados sin exponer direcciones privadas, credenciales, configuraciones, sesiones ni datos de usuarios. La publicación pública autorizada de sitios web permanece separada de las consolas privadas.

## Un caso de aprendizaje: permisos documentales

El objetivo no es solo encontrar archivos: un usuario debe poder acceder a aquellos que le corresponden y no recibir archivos reservados. Las pruebas utilizaron perfiles y documentos ficticios, compararon respuestas permitidas y denegadas, y verificaron que los archivos originales, el contenido indexado y permisos permanecieran intactos. Una búsqueda correcta y un acceso denegado correctamente son evidencias diferentes. Este corte inicial acredita lectura en los escenarios evaluados; el [complemento de la tarde](document-center-validacion-2026-12-29.md) añade escritura e importación en el laboratorio, no concurrencia masiva ni recuperación.

**Pendientes:** concluir las pruebas funcionales de Document Center; mantener la continuidad y recuperación general abiertas; validar la conectividad externa por servicio cuando corresponda y conservar la revisión móvil. Seguir el orden aprobado del proyecto. No se realizaron nuevas pruebas de infraestructura al preparar esta actualización documental.

**Continuidad posterior (publicada el 30 dic.):** [preparación del respaldo de Document Center](../respaldos-y-continuidad/document-center-respaldo-2026-12-29.md). Se conserva este corte histórico; la nueva bitácora distingue almacenamiento verificado, componentes creados y recuperación pendiente.
