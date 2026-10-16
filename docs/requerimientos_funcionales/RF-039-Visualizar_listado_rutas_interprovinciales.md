### RF039: Visualizar listado de rutas interprovinciales registradas
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Coordinador de Operaciones / Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá consultar y desplegar en una tabla administrativa el catálogo consolidado de todas las rutas interprovinciales registradas en la organización, exponiendo su código, origen, destino, distancia en kilómetros, cantidad de paradas autorizadas configuradas y estado operativo ('ACTIVA', 'INACTIVA').
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de lectura de rutas (`rutas:listar`).
- **Datos de Entrada:**
  - Parámetros en URL: `page`, `limit`, `estado` ('ACTIVA', 'INACTIVA', opcional), `sort_by` ('codigo_ruta', 'nombre_ruta', 'distancia_estimada_km').
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `data`: Arreglo de rutas conteniendo: `id_ruta`, `codigo_ruta`, `nombre_ruta`, `terminal_origen`, `terminal_destino`, `distancia_estimada_km`, `total_paradas_autorizadas` (entero calculado), `tiene_trazado` (booleano), `estado`.
  - `pagination`: Metadatos de la paginación.
- **Flujo Principal:**
  1. El usuario hace clic en "Rutas y Corredores" en el menú de navegación web.
  2. El frontend despacha una solicitud HTTP GET a `/api/v1/rutas` con los parámetros de paginación.
  3. El backend valida los parámetros y ejecuta la consulta SQL:
     `SELECT r.*, COUNT(p.id_parada) AS total_paradas_autorizadas,`
     `(r.geometria_trazado IS NOT NULL) AS tiene_trazado`
     `FROM RUTA_ASIGNADA r`
     `LEFT JOIN PARADA_RUTA p ON r.id_ruta = p.id_ruta AND p.estado = 'ACTIVA'`
     `GROUP BY r.id_ruta`
     `LIMIT :limit OFFSET :offset`.
  4. Resuelve el conteo total para la paginación.
  5. Retorna la estructura JSON con código HTTP 200 OK.
  6. La interfaz web renderiza la tabla con badges visuales que distinguen rutas activas e inactivas.
- **Flujos Alternativos:**
  - *2a. Búsqueda por texto:* El usuario ingresa un término en el buscador (ej. "Huancayo"); el backend filtra los resultados por coincidencias en origen, destino o nombre de ruta.
- **Excepciones:**
  - *3a. Base de datos no disponible:* Retorna HTTP 500 Internal Server Error.
- **Postcondiciones:**
  - Operación de consulta pura; no altera registros en base de datos.
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-06: La consulta tabular de rutas debe excluir por defecto la geometría espacial completa (LineString) para optimizar el tamaño de la carga útil JSON y acelerar la respuesta de la red.