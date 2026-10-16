### RF015: Visualizar listado de unidades de la flota
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador del Sistema / Coordinador de Operaciones
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consultar y renderizar una tabla paginada con el inventario de todas las unidades de transporte interprovincial de la empresa, mostrando un resumen visual del estado operativo, dispositivo IoT enlazado, kilometraje acumulado y último conductor asignado[cite: 1].
- **Precondiciones:**
  1. El usuario solicitante posee una sesión activa con permisos de lectura de flota (`flota:listar`).
- **Datos de Entrada:**
  - Parámetros de consulta en URL:
    - `page`: Entero positivo (predeterminado: 1).
    - `limit`: Entero (predeterminado: 15, máximo: 100).
    - `sort_by`: Columna ('placa', 'marca', 'kilometraje_acumulado', 'fecha_registro') (predeterminado: 'placa')[cite: 1].
    - `order`: Dirección ('ASC', 'DESC').
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo de unidades conteniendo: `id_unidad`[cite: 1], `placa`[cite: 1], `marca`[cite: 1], `modelo`[cite: 1], `ano_fabricacion`[cite: 1], `kilometraje_acumulado`[cite: 1], `estado` ('DISPONIBLE', 'EN_RUTA', 'EN_TALLER', 'INACTIVO')[cite: 1], `dispositivo_mac` (o null si no tiene IoT enlazado)[cite: 1], `conductor_actual` (nombre o null).
  - `pagination`: Objeto con metadatos de paginación (`total_records`, `total_pages`, etc.).
- **Flujo Principal:**
  1. El usuario accede a la sección "Gestión de Flota" del menú web.
  2. El frontend ejecuta una solicitud HTTP GET hacia `/api/v1/flota/unidades` con los parámetros de paginación estándar.
  3. El backend valida y limpia los parámetros de entrada.
  4. Ejecuta una consulta SQL combinando la tabla `UNIDAD_VEHICULAR` con `DISPOSITIVO_IOT` y `CONDUCTOR` mediante `LEFT JOIN`[cite: 1].
  5. Computa el conteo total de registros para la paginación.
  6. Devuelve el resultado en formato JSON estructurado con código HTTP 200 OK.
  7. El cliente frontend procesa la respuesta y dibuja la tabla con badges semánticos según el estado del vehículo.
- **Flujos Alternativos:**
  - *2a. Paginación asíncrona:* Al pulsar los botones de página siguiente/anterior, el frontend solicita únicamente la página deseada (`page=N`) actualizando la tabla sin recargar la pantalla.
- **Excepciones:**
  - *3a. Parámetros fuera de rango:* Si se envían límites absurdos (ej. `limit=0` o letras), el sistema normaliza a valores seguros (`limit=15`).
- **Postcondiciones:**
  - Consulta de solo lectura; no modifica ningún registro en persistencia.
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-03: La consulta de flota debe resolverse utilizando índices sobre las columnas `placa` y `estado` para mantener el tiempo de respuesta por debajo de 250 ms.