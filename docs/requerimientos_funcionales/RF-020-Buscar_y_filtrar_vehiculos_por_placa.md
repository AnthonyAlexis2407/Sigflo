### RF020: Buscar y filtrar vehículos por placa, modelo o estado operativo
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador del Sistema / Coordinador de Operaciones
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Baja (Could)
- **Descripción Detallada:** El sistema deberá proveer un motor de búsqueda y filtrado dinámico en la interfaz de gestión de flota que permita acotar la relación de vehículos en pantalla mediante texto coincidente parcial (en placa, marca o modelo) y selectores exactos de estado operativo ('DISPONIBLE', 'EN_RUTA', 'EN_TALLER', 'INACTIVO')[cite: 1].
- **Precondiciones:**
  1. El usuario tiene acceso a la vista de inventario de flota.
- **Datos de Entrada:**
  - `q`: Cadena de texto libre para búsqueda parcial (opcional).
  - `estado`: Enumerador para filtrado de estado (opcional)[cite: 1].
  - `marca`: Cadena con la marca seleccionada (opcional).
  - `con_dispositivo_iot`: Booleano para filtrar buses con o sin módulo telemétrico (opcional)[cite: 1].
  - Paginación: `page` y `limit`.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Colección paginada de unidades vehiculares que cumplen los criterios combinados[cite: 1].
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El usuario ingresa texto en la barra de búsqueda rápida o selecciona un filtro en los desplegables de cabecera.
  2. Tras una pausa de mecanografía de 300 ms (*debounce*), el frontend genera la petición HTTP GET hacia `/api/v1/flota/unidades?q={q}&estado={estado}&page=1`.
  3. El backend intercepta los parámetros y construye dinámicamente la consulta con sentencias parametrizadas seguras.
  4. Aplica las cláusulas:
     `WHERE (placa ILIKE :q OR marca ILIKE :q OR modelo ILIKE :q)`
     `AND (:estado IS NULL OR estado = :estado)`[cite: 1].
  5. Ejecuta la consulta SQL con `LIMIT` y `OFFSET`.
  6. Devuelve la lista filtrada con código HTTP 200 OK.
  7. El cliente frontend repinta la tabla de forma asíncrona.
- **Flujos Alternativos:**
  - *1a. Restablecimiento de filtros:* El usuario pulsa "Limpiar Filtros"; la interfaz restablece la vista base sin parámetros restrictivos.
- **Excepciones:**
  - *5a. Consulta sin resultados:* Si ninguna unidad satisface los filtros, se devuelve un arreglo vacío (`data: []`) con HTTP 200 OK y se muestra en pantalla: "No se encontraron vehículos que coincidan con los filtros aplicados".
- **Postcondiciones:**
  - Operación idempotente de solo lectura.
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-04: Todas las consultas de búsqueda de texto parcial en vehículos deben ejecutarse mediante índices trigramados (`pg_trgm`) sobre las columnas `placa`, `marca` y `modelo` para optimizar el rendimiento.