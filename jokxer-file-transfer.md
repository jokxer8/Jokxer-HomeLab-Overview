# Jokxer File Transfer: una biblioteca, dos formas de acceso

[Inicio](README.md) · [Plan Maestro](PLAN-MAESTRO.md) · [Infraestructura](infraestructura.md)

**Corte: 5 de diciembre de 2026, Santo Domingo.** SFTPGo se instaló sobre almacenamiento dedicado y ya se observó la pantalla de acceso del portal HTTPS. Que cargue el portal no significa que los archivos sean públicos ni que el acceso externo completo esté certificado.

| Uso | Cómo está diseñado | Qué se comprobó |
|---|---|---|
| Gestionar la biblioteca | Una cuenta gestora sube y organiza el contenido. Los colaboradores no reciben almacenamiento separado. | Se verificaron los permisos de dos cuentas y una subida y descarga de control. |
| Consultar como colaborador | Cuenta registrada con permiso para listar y descargar, sin editar ni borrar. | Permisos de las cuentas verificadas en el entorno privado; falta la prueba desde Internet. |
| Compartir un archivo puntual | Enlace específico en lugar de abrir acceso a toda la biblioteca. | La descarga anónima por Internet queda pendiente de una prueba específica. |

**Lo que aprendí del almacenamiento:** ver una carpeta no basta para confiar en ella. El montaje se corrigió sin recrear el volumen y se verificó que, si el volumen no está montado, el servicio no puede usar un directorio alternativo. La reserva nominal de **2 TB** quedó comprobada, con **13/13 controles de estabilidad**. Una descarga de prueba coincidió por SHA-256 entre Debian y Windows.

**Separación de acceso:** el túnel sirve el portal de descarga, no la administración. En las comprobaciones del proxy, la pantalla de acceso respondió y las rutas administrativas probadas no quedaron disponibles por ese camino. Falta probar desde fuera la sesión autenticada, los permisos, una descarga y la trazabilidad de extremo a extremo.
