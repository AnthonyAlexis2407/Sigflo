### RF009: Visualizar listado de usuarios del sistema
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer una vista administrativa que consulte, estructure y presente de manera tabular y paginada el inventario completo de usuarios registrados en el software, permitiendo la visualización ordenada de sus datos principales de filiación, estado y fecha de última interacción.
- **Precondiciones:**
  1. El Administrador debe encontrarse autenticado y contar con el permiso `usuarios:listar`.
- **Datos de Entrada:**
  - Parámetros de consulta (Query Params) opcionales:
    - `page`: Entero positivo (predeterminado: 1).
    - `limit`: Entero positivo representando el tamaño de página (predeterminado: 20, máximo: 100).
    - `sort_by`: Cadena con el nombre de la columna para ordenación ('nombres', 'apellidos', 'email', 'fecha_creacion', 'ultimo_login') (predeterminado: 'fecha_creacion').
    - `order`: Cadena de dirección de ordenamiento ('ASC', 'DESC') (predeterminado: 'DESC').
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `data`: Arreglo de objetos JSON conteniendo para cada usuario:
    - `id_usuario`: UUIDv4.
    - `nombre_completo`: Cadena concatenando nombres y apellidos.
    - `tipo_documento`: String.
    - `numero_documento`: String.
    - `email`: String.
    - `telefono`: String.
    - `rol`: Objeto con `id_rol` y `nombre_rol`.
    - `estado`: String ('ACTIVO', 'INACTIVO', 'PENDIENTE_ACTIVACION', 'SUSPENDIDO').
    - `ultimo_login`: Timestamp ISO 8601 o null si nunca ingresó.
    - `fecha_creacion`: Timestamp ISO 8601.
  - `pagination`: Objeto con metadatos:
    - `total_records`: Entero con el total absoluto de registros encontrados.
    - `current_page`: Entero con la página actual servida.
    - `total_pages`: Entero resultante de $\lceil \text{total\_records} / \text{limit} \rceil$.
    - `has_next`: Booleano indicando si existen páginas posteriores.
    - `has_prev`: Booleano indicando si existen páginas anteriores.
- **Flujo Principal:**
  1. El Administrador hace clic en la pestaña "Usuarios" del menú de navegación lateral.
  2. El cliente frontend emite una solicitud HTTP GET al endpoint `/api/v1/usuarios` incluyendo los parámetros predeterminados de paginación (`page=1&limit=20&sort_by=fecha_creacion&order=DESC`).
  3. El backend intercepta la solicitud, extrae y valida los parámetros de paginación asegurando que los valores numéricos sean válidos y el campo de ordenamiento pertenezca a la lista blanca permitida.
  4. El servicio ejecuta una consulta SQL a la tabla `USUARIO` aplicando un `JOIN` con la tabla `ROL`, calculando el offset mediante la fórmula: $\text{offset} = (\text{page} - 1) \times \text{limit}$.
  5. De forma paralela o encadenada mediante funciones de ventana, se computa el conteo total de filas (`COUNT(*) OVER()`).
  6. La base de datos resuelve la consulta indexada y retorna el subconjunto de filas al backend.
  7. El backend serializa la respuesta en el formato JSON estándar y responde con HTTP 200 OK.
  8. La interfaz web procesa la respuesta y renderiza la tabla con diseño responsive, incluyendo controles de paginación y etiquetas de estado con colores semánticos (Verde para Activo, Gris para Inactivo, Amarillo para Pendiente).
- **Flujos Alternativos:**
  - *2a. Modificación de tamaño de página:* El Administrador selecciona visualizar 50 registros por página; el frontend reemite la solicitud con `limit=50&page=1` y la tabla se redibuja.
- **Excepciones:**
  - *3a. Parámetros de paginación inválidos:* Si el cliente envía `page=-1` o `limit=500`, el sistema corrige los valores a los límites permitidos (`page=1`, `limit=100`) o retorna HTTP 400 Bad Request si los tipos de datos no son enteros.
  - *4a. Inyección SQL en parámetro sort_by:* Si el parámetro `sort_by` contiene caracteres ajenos a la lista blanca de columnas seguras, el backend sanitiza el campo y fuerza el ordenamiento por `fecha_creacion` por defecto.
- **Postcondiciones:**
  - No se altera el estado de la base de datos (operación idempotente de solo lectura).
- **Reglas de Negocio y Validaciones:**
  - RN-SIST-01 (Paginación obligatoria): Ninguna consulta masiva de usuarios podrá ejecutarse sin paginación; el límite máximo absoluto permitido por solicitud será de 100 registros para salvaguardar la memoria del servidor.