### RF140: Consultar registro de auditoría de exportaciones de datos
- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Oficial de Seguridad de la Información[cite: 1, 3]
- **Actores Secundarios:** Base de Datos de Auditoría Inmutable (Log de Exportaciones)[cite: 1, 3]
- **Prioridad:** Baja (Could)
- **Descripción Detallada:** El sistema deberá registrar y permitir auditar en una consola de seguridad inmutable el registro exhaustivo de todas las descargas y exportaciones de datos telemétricos, reportes de paradas e historiales de mantenimiento realizadas por cualquier usuario, documentando la identidad del solicitante, fecha y hora exacta, dirección IP, tipo de conjunto de datos extraído, cantidad de filas procesadas y si se aplicó anonimización ética[cite: 1, 3].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `auditoria:exportaciones`[cite: 1, 3].
- **Datos de Entrada:**
  - Parámetros de consulta opcionales: `id_usuario`, `fecha_inicio`, `fecha_fin`, `tipo_dataset` ('TELEMETRIA', 'PARADAS', 'ORDENES_TRABAJO', 'TODOS')[cite: 1, 3].
  - Paginación: `page` y `limit`[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo de registros de auditoría conteniendo:
    - `id_log_exportacion`: UUIDv4 inmutable[cite: 1, 3].
    - `timestamp`: Timestamp ISO 8601 de la descarga[cite: 1, 3].
    - `usuario_nombre`: Nombre completo y correo del usuario que exportó los datos[cite: 1, 3].
    - `rol_usuario`: Rol del solicitante[cite: 1, 3].
    - `ip_origen`: Dirección IP pública de la petición[cite: 1, 3].
    - `tipo_reporte`: String ('TELEMETRIA_CSV', 'PARADAS_EXCEL', 'ORDENES_TRABAJO_EXCEL')[cite: 1, 3].
    - `filtros_aplicados_json`: Carga JSON con los parámetros de fecha, unidad y ruta usados[cite: 1, 3].
    - `total_filas_exportadas`: Entero con la cantidad de registros extraídos[cite: 1, 3].
    - `fue_anonimizado`: Booleano confirmando la aplicación de la regla RF139[cite: 1, 3].
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El Administrador o Auditor de Sistemas accede a la sección "Seguridad y Auditoría de Exportaciones"[cite: 1, 3].
  2. El frontend despacha una solicitud HTTP GET a `/api/v1/auditoria/exportaciones`[cite: 1, 3].
  3. El backend valida los privilegios del actor de seguridad[cite: 1, 3].
  4. Ejecuta una consulta indexada sobre la tabla inmutable `LOG_AUDITORIA_EXPORTACIONES` ordenando por `timestamp DESC`[cite: 1, 3].
  5. Resuelve la paginación y conteo total de descargas realizadas en la historia del software[cite: 1, 3].
  6. Devuelve la colección en formato JSON con código HTTP 200 OK[cite: 1, 3].
  7. La interfaz web renderiza una tabla de auditoría corporativa con filtros rápidos por fecha y tipo de reporte, permitiendo auditar posibles fugas de información o verificar la fecha de generación de los datasets de la tesis[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Alerta por descarga masiva sospechosa:* Si un usuario descarga en una sola solicitud más de 1,000,000 de registros de telemetría o ejecuta más de 5 exportaciones consecutivas en una hora, la fila se resalta en color naranja y el sistema genera una notificación automática al Administrador general de la plataforma.
- **Excepciones:**
  - *3a. Usuario no autorizado:* Si un Coordinador de Operaciones o Conductor intenta acceder a la bitácora de exportaciones, el sistema retorna HTTP 403 Forbidden y registra el intento de acceso indebido.
- **Postcondiciones:**
  - Trazabilidad y gobernanza de datos completa sobre la extracción de información confidencial y operativa de la empresa[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-AUD-03: La tabla `LOG_AUDITORIA_EXPORTACIONES` es de inserción pura (`INSERT-ONLY`); ningún usuario ni rutina interna tendrá privilegios de modificación (`UPDATE`) o borrado (`DELETE`) sobre los asientos de auditoría de descargas para garantizar la inmutabilidad pericial de los registros[cite: 1, 3].