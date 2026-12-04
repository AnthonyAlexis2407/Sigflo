### RF136: Exportar series de tiempo telemétricas en formato CSV

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M11 — Reportes, KPIs y Exportación
- **Actor Principal:** Administrador del Sistema / Tesista / Investigador Académico[cite: 1, 3]
- **Actores Secundarios:** Base de Datos de Series de Tiempo (TimescaleDB / Procedimiento de Exportación en Streaming)[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir al Administrador o Tesista exportar los conjuntos de datos masivos de lecturas telemétricas crudas (marcas temporales, identificador del bus, sensor, coordenadas geográficas, velocidad, RPM, temperatura, presión de aceite y aceleración triaxial) en archivos de texto estructurado delimitados por comas (.csv), facilitando la descarga de datasets limpios para su verificación empírica y procesamiento en software estadístico externo (SPSS, R o Python) conforme al Anexo 06 de la tesis[cite: 1, 3].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada y posee el permiso `exportar:telemetria`[cite: 1, 3].
  2. Existen datos telemétricos registrados en el rango de fechas seleccionado[cite: 1, 3].
- **Datos de Entrada:**
  - `fecha_inicio`, `fecha_fin`: Rango temporal de la serie de tiempo a extraer[cite: 1, 3].
  - `id_unidad`: UUIDv4 del vehículo (o 'TODAS_LAS_UNIDADES')[cite: 1, 3].
  - `frecuencia_remuestreo`: Selector ('CRUDA_1HZ', 'AGREGADA_10S', 'AGREGADA_1MIN') para controlar el volumen de filas exportadas.
- **Datos de Salida:**
  - Archivo descargable comprimido en formato ZIP conteniendo uno o más ficheros `.csv` delimitados por comas, con codificación de caracteres UTF-8 con BOM y cabecera estándar de columnas[cite: 1, 3].
- **Flujo Principal:**
  1. El usuario accede a la sección "Exportación de Datos para Investigación" en el menú del sistema[cite: 1, 3].
  2. Selecciona "Telemetría Vehicular Cruda"[cite: 1, 3].
  3. Establece el rango de fechas, selecciona el ómnibus deseado y elige la frecuencia de muestreo cruda a 1 Hz[cite: 1, 3].
  4. Presiona el botón "Generar y Descargar Dataset CSV"[cite: 1, 3].
  5. El frontend envía una solicitud HTTP GET hacia `/api/v1/exportaciones/telemetria.csv?...`[cite: 1, 3].
  6. El backend valida los privilegios y parámetros de consulta[cite: 1, 3].
  7. Abre un cursor de lectura en streaming sobre TimescaleDB para transmitir los datos por bloques sin saturar la memoria RAM del servidor web:
     `SELECT to_char(marca_tiempo, 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS timestamp_iso,`
     `u.placa, d.mac_address, lt.latitud, lt.longitud, lt.velocidad, lt.rpm,`
     `lt.temperatura_motor, lt.presion_aceite, lt.vibracion_rms_x, lt.vibracion_rms_y, lt.vibracion_rms_z,`
     `lt.sincronizado_offline`
     `FROM LECTURA_TELEMETRIA lt`
     `JOIN UNIDAD_VEHICULAR u ON lt.id_unidad = u.id_unidad`
     `JOIN DISPOSITIVO_IOT d ON lt.id_dispositivo = d.id_dispositivo`
     `WHERE lt.marca_tiempo >= :inicio AND lt.marca_tiempo <= :fin`
     `ORDER BY lt.marca_tiempo ASC`[cite: 1, 3].
  8. Configura las cabeceras HTTP de respuesta:
     `Content-Type: text/csv; charset=utf-8`
     `Content-Disposition: attachment; filename="dataset_telemetria_flota_2026.csv"`[cite: 1, 3].
  9. Transmite la cabecera de columnas y canaliza el flujo continuo de registros directamente al socket del navegador cliente[cite: 1, 3].
  10. Asienta el evento de descarga masiva en la bitácora de auditoría inmutable (RF140)[cite: 1, 3].
  11. El navegador del usuario descarga el archivo completo en su disco local[cite: 1, 3].
- **Flujos Alternativos:**
  - *7a. Exportación asíncrona por gran volumen (> 500,000 filas):* Si la consulta abarca varios meses de telemetría a 1 Hz, el backend encola una tarea asíncrona de procesamiento en segundo plano (Celery / Background Worker), genera el archivo ZIP en disco temporal y notifica al usuario por correo electrónico cuando el enlace de descarga esté listo[cite: 1].
- **Excepciones:**
  - *6a. Rango sin datos:* Si no hay lecturas telemétricas en ese periodo, el sistema cancela la descarga y emite HTTP 404 con mensaje: "No se encontraron registros de telemetría en el rango seleccionado"[cite: 1, 3].
- **Postcondiciones:**
  - Obtención de la base de datos cruda formalizada en el Anexo 06 de la tesis para verificación independiente por parte del jurado evaluador[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-EXP-01: Toda exportación telemétrica debe utilizar el punto decimal (`.`) para magnitudes de coma flotante y el formato de fecha y hora ISO 8601 UTC para garantizar interoperabilidad directa con scripts de Python, R y SPSS[cite: 1].