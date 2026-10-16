### RF012: Consultar registro histórico de accesos y sesiones de un usuario
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos de Auditoría / Transaccional
- **Prioridad:** Baja (Could)
- **Descripción Detallada:** El sistema deberá permitir al Administrador auditar el historial cronológico detallado de todos los intentos de inicio de sesión y sesiones ejecutadas por un usuario en particular, exponiendo la fecha y hora de la transacción, la dirección IP pública de origen, el agente de usuario, el resultado de la autenticación y las marcas de desconexión.
- **Precondiciones:**
  1. El Administrador debe contar con sesión activa y poseer el permiso `auditoria:consultar`.
  2. El usuario objetivo debe existir en el sistema.
- **Datos de Entrada:**
  - `id_usuario`: UUIDv4 del usuario a auditar (en la ruta URL).
  - Parámetros de consulta opcionales:
    - `fecha_inicio`: Fecha en formato ISO 8601 (YYYY-MM-DD).
    - `fecha_fin`: Fecha en formato ISO 8601 (YYYY-MM-DD).
    - `resultado`: Enumerador opcional ('EXITOSO', 'FALLIDO_PASSWORD', 'BLOQUEADO').
    - Paginación: `page` (predeterminado 1) y `limit` (predeterminado 20).
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `historial_accesos`: Arreglo de objetos JSON conteniendo:
    - `id_registro`: UUIDv4 de la sesión o intento.
    - `timestamp_intento`: Timestamp ISO 8601.
    - `ip_origen`: Cadena representativa de la dirección IPv4 o IPv6.
    - `dispositivo_info`: Cadena parseada del User-Agent (ej. "Chrome 128 / Windows 11" o "App Móvil Conductor / Android 14").
    - `estado_acceso`: String ('EXITOSO', 'FALLIDO_PASSWORD', 'BLOQUEADO').
    - `fecha_cierre_sesion`: Timestamp ISO 8601 o null si la sesión expiró o sigue activa.
    - `tipo_cierre`: String ('LOGOUT_VOLUNTARIO', 'EXPIRACION_NATURAL', 'REVOCACION_ADMIN', null).
  - `pagination`: Metadatos estándar de paginación.
- **Flujo Principal:**
  1. El Administrador abre la ficha de detalle de un usuario y pulsa la pestaña "Seguridad y Accesos".
  2. El frontend ejecuta una petición HTTP GET a `/api/v1/usuarios/{id_usuario}/historial-accesos`.
  3. El backend valida la existencia del usuario objetivo y la legitimidad de los parámetros temporales de consulta.
  4. El servicio ejecuta una consulta sobre la tabla histórica `SESION_USUARIO` y la tabla de auditoría `LOG_AUTENTICACION` vinculadas al `id_usuario`, ordenadas de forma descendente por `timestamp_intento`.
  5. La base de datos resuelve la consulta empleando el índice compuesto `(id_usuario, timestamp_intento DESC)` y devuelve las filas paginadas.
  6. El backend procesa las cadenas de User-Agent convirtiéndolas en información amigable de dispositivo y navegador.
  7. El servidor responde con HTTP 200 OK adjuntando la lista paginada y sus metadatos.
  8. La interfaz web renderiza una línea de tiempo cronológica o tabla de auditoría con distintivos visuales (Verde para accesos exitosos, Rojo para intentos fallidos, Naranja para bloqueos).
- **Flujos Alternativos:**
  - *1a. Filtrado por rango de fechas:* El Administrador selecciona ver únicamente los accesos de los últimos 7 días; el frontend envía `fecha_inicio` y `fecha_fin`, acotando la consulta en la cláusula SQL.
- **Excepciones:**
  - *3a. Usuario inexistente:* Si el `id_usuario` no figura en el sistema, se retorna HTTP 404 Not Found: "El usuario especificado no existe".
  - *3b. Rango de fechas ilógico:* Si `fecha_inicio` es posterior a `fecha_fin`, el backend retorna HTTP 400 Bad Request: "El rango de fechas especificado es incongruente".
- **Postcondiciones:**
  - Consulta de auditoría pura; no altera registros de datos.
- **Reglas de Negocio y Validaciones:**
  - RN-AUD-01 (Inmutabilidad del registro de accesos): Los registros de la tabla `LOG_AUTENTICACION` y `SESION_USUARIO` son de estricta inserción (`INSERT-ONLY`); ninguna rutina del sistema ni usuario administrativo tendrá privilegios para modificar o suprimir registros de auditoría de acceso pasados.