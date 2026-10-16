### RF024: Consultar histórico de cambios y asignaciones de una unidad vehicular
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador del Sistema / Auditor Interno
- **Actores Secundarios:** Base de Datos Transaccional (Tablas Históricas)
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá consolidar y exponer en una línea de tiempo cronológica todos los eventos trascendentales ocurridos a lo largo de la vida útil de una unidad vehicular, tales como altas, bajas temporales, emparejamientos y desvinculaciones de hardware IoT, recambios de odómetro y asignaciones históricas de conductores[cite: 1].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de auditoría de flota.
  2. La unidad consultada existe en el sistema[cite: 1].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo (en la ruta URL)[cite: 1].
  - Parámetros opcionales: `tipo_evento` ('IOT', 'CONDUCTOR', 'ESTADO', 'ODOMETRO'), `fecha_inicio`, `fecha_fin`.
  - Paginación: `page` y `limit`.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `timeline`: Arreglo ordenado de eventos conteniendo: `timestamp`, `categoria_evento`, `descripcion_evento`, `usuario_responsable`, `valores_previos` (JSON), `valores_nuevos` (JSON).
  - `pagination`: Metadatos de la paginación.
- **Flujo Principal:**
  1. El Administrador ingresa a la ficha de la unidad y selecciona la pestaña "Historial y Trazabilidad"[cite: 1].
  2. El frontend ejecuta una petición HTTP GET a `/api/v1/flota/unidades/{id_unidad}/historial`.
  3. El backend verifica la existencia del bus y consulta de manera unificada mediante sentencias `UNION ALL` las tablas: `HISTORICO_ESTADO_VEHICULO`, `HISTORICO_IOT_ASIGNACION`, `HISTORICO_ODOMETRO` y `ASIGNACION_CONDUCTOR_VEHICULO`.
  4. Ordena los resultados de manera estrictamente cronológica descendente (`ORDER BY timestamp DESC`).
  5. Aplica la paginación correspondiente.
  6. Retorna la colección estructurada con código HTTP 200 OK.
  7. El cliente web dibuja una interfaz gráfica interactiva en formato de línea de tiempo con iconos identificativos por categoría.
- **Flujos Alternativos:**
  - *1a. Filtrado específico:* El usuario selecciona visualizar únicamente el historial de emparejamientos de dispositivos IoT; el sistema acota la consulta a dicha categoría.
- **Excepciones:**
  - *2a. Unidad inexistente:* Retorna HTTP 404 Not Found.
- **Postcondiciones:**
  - Operación de solo lectura que garantiza la transparencia y auditabilidad del activo vehicular ante revisiones técnicas o peritajes.
- **Reglas de Negocio y Validaciones:**
  - RN-AUD-02: Todas las tablas históricas subyacentes son inmutables (`INSERT-ONLY`); ningún usuario tiene capacidad operativa de eliminar o modificar entradas de la línea de tiempo.