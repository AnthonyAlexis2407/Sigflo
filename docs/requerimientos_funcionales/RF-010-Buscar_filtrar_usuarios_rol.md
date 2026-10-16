### RF010: Buscar y filtrar usuarios por rol, nombre o estado
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional (Índices B-Tree / GIN)
- **Prioridad:** Baja (Could)
- **Descripción Detallada:** El sistema deberá permitir al Administrador realizar búsquedas por aproximación textual y aplicar filtros combinados sobre el catálogo de usuarios para localizar rápidamente colaboradores en función de su nombre, apellidos, documento de identidad, rol asignado o estado operativo.
- **Precondiciones:**
  1. El Administrador debe encontrarse autenticado y contar con permisos de visualización de usuarios.
- **Datos de Entrada:**
  - Parámetros de filtrado en la URL (Query Params):
    - `q`: Cadena de búsqueda textual libre (mínimo 2 caracteres, opcional).
    - `rol_id`: Identificador de rol para coincidencia exacta (opcional).
    - `estado`: Cadena con el estado exacto a filtrar ('ACTIVO', 'INACTIVO', 'PENDIENTE_ACTIVACION', 'SUSPENDIDO') (opcional).
    - Parámetros de paginación: `page` y `limit`.
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `data`: Arreglo de usuarios coincidentes con la misma estructura definida en RF009.
  - `pagination`: Metadatos de la paginación recalculados sobre el universo filtrado.
- **Flujo Principal:**
  1. El Administrador introduce un término de búsqueda en la barra de texto (ej. "Carlos" o "45879632") o selecciona un filtro en los desplegables de Rol o Estado.
  2. Tras una pausa de mecanografía de 300 ms (*debounce* en el frontend) o al presionar Enter, el cliente envía una petición HTTP GET a `/api/v1/usuarios` adjuntando los parámetros combinados (ej. `?q=carlos&rol_id=2&estado=ACTIVO&page=1&limit=20`).
  3. El backend intercepta los parámetros y construye dinámicamente las cláusulas de consulta utilizando sentencias parametrizadas seguras para evitar inyección SQL.
  4. Si se proporcionó el parámetro `q`:
     - El backend aplica una condición de coincidencia parcial utilizando el operador `ILIKE` o la búsqueda trigram de PostgreSQL (`pg_trgm`): `(nombres ILIKE '%q%' OR apellidos ILIKE '%q%' OR numero_documento ILIKE '%q%' OR email ILIKE '%q%')`.
  5. Si se proporcionó `rol_id`, agrega la cláusula `AND usuario.id_rol = :rol_id`.
  6. Si se proporcionó `estado`, agrega la cláusula `AND usuario.estado = :estado`.
  7. Se ejecuta la consulta sobre la base de datos limitando y paginando los resultados.
  8. La base de datos responde haciendo uso de los índices correspondientes.
  9. El backend serializa la colección filtrada y responde con HTTP 200 OK.
  10. El frontend actualiza la tabla mostrando exclusivamente los registros coincidentes y actualiza el contador de coincidencias encontradas.
- **Flujos Alternativos:**
  - *1a. Limpieza de filtros:* El Administrador pulsa "Limpiar Filtros"; el frontend restablece la consulta a los parámetros base de RF009 y recupera el listado completo sin condiciones restrictivas.
- **Excepciones:**
  - *7a. Cero coincidencias:* Si ningún usuario satisface la combinación de criterios de búsqueda, el sistema retorna HTTP 200 OK con `data: []` y `total_records: 0`. El frontend despliega un mensaje amigable: "No se encontraron usuarios que coincidan con los criterios de búsqueda establecidos".
- **Postcondiciones:**
  - Operación idempotente de solo lectura; no modifica ningún estado en la persistencia.
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-02 (Consultas parametrizadas obligatorias): Queda estrictamente prohibida la concatenación manual de cadenas en las cláusulas `WHERE`; todos los valores de búsqueda deben ligarse mediante variables ligadas (*bind variables*) preparadas para prevenir vectores de inyección SQL.