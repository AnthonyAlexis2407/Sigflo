### RF006: Asignar rol a un usuario
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional, Servidor de Sesiones (Redis)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Administrador reasignar o modificar el rol funcional atribuido a un usuario registrado para actualizar sus permisos de acceso en los módulos de software, aplicando la invalidación inmediata de tokens activos para exigir la reautenticación bajo las nuevas políticas de seguridad.
- **Precondiciones:**
  1. El usuario solicitante debe tener una sesión activa con el rol 'ROLE_ADMIN' y poseer el permiso `usuarios:asignar_rol`.
  2. El usuario objetivo debe encontrarse en estado 'ACTIVO'.
  3. El rol a asignar debe existir en el catálogo de roles del sistema.
- **Datos de Entrada:**
  - `id_usuario`: Identificador único (UUIDv4) del colaborador cuyo rol será alterado.
  - `nuevo_rol_id`: Identificador único (UUIDv4 o Integer) correspondiente al rol que se desea asignar.
  - `motivo_cambio`: Cadena de texto descriptiva (mínimo 10 caracteres) justificando la reasignación por motivos de auditoría interna.
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `resultado`: Objeto JSON con el `id_usuario`, `rol_anterior`, `rol_nuevo`, `fecha_reasignacion` y `total_sesiones_revocadas`.
- **Flujo Principal:**
  1. El Administrador navega a la sección de detalle de un colaborador y selecciona la opción "Modificar Rol Operativo".
  2. El sistema despliega un diálogo modal que exhibe el rol actual del usuario y una lista desplegable con los roles disponibles: Administrador, Coordinador de Operaciones, Jefe de Taller y Conductor.
  3. El Administrador selecciona el nuevo rol, introduce el motivo del cambio y confirma la operación.
  4. El cliente envía una petición HTTP PUT al endpoint `/api/v1/usuarios/{id_usuario}/rol` con la carga útil correspondiente.
  5. El backend intercepta la solicitud y valida que el `id_usuario` no corresponda al propio Administrador en sesión (regla de protección contra auto-degradación).
  6. Si el usuario objetivo es actualmente el único Administrador con estado activo en el sistema, la operación es rechazada de forma preventiva.
  7. El sistema verifica que el `nuevo_rol_id` corresponda a un rol válido en la base de datos.
  8. Se inicia una transacción de base de datos que actualiza la clave foránea `id_rol` en la tabla `USUARIO` y crea un registro histórico en la tabla `AUDITORIA_ROL` registrando el rol previo, el nuevo rol, el motivo y el ID del Administrador actuante.
  9. El backend consulta en la tabla `SESION_USUARIO` todas las sesiones activas del usuario objetivo y conmuta su estado a `REVOCADO`.
  10. Se registran en la lista negra de Redis los identificadores de tokens de acceso vinculados a dichas sesiones para forzar el rechazo inmediato en subsiguientes peticiones HTTP.
  11. Se consolida la transacción de base de datos (COMMIT).
  12. El servidor responde con código HTTP 200 OK y los metadatos de la reasignación.
- **Flujos Alternativos:**
  - *5a. El usuario ya posee el rol indicado:* Si se selecciona el mismo rol que el usuario ya ostenta, el sistema responde con HTTP 304 Not Modified o un mensaje informativo: "El usuario ya cuenta con el rol asignado".
- **Excepciones:**
  - *5b. Auto-degradación de privilegios:* Si el Administrador intenta cambiar su propio rol, el sistema bloquea la solicitud y responde con HTTP 400 Bad Request: "No está permitido modificar el rol de su propia cuenta de usuario".
  - *6a. Intento de eliminación del último administrador:* Si el usuario a degradar es el único con rol 'ROLE_ADMIN' activo en el software, se retorna HTTP 409 Conflict: "Operación denegada: El sistema debe mantener al menos un usuario Administrador activo".
  - *7a. Rol inexistente:* Si el `nuevo_rol_id` no existe en la base de datos, se responde con HTTP 404 Not Found: "El rol indicado no existe en el sistema".
- **Postcondiciones:**
  - La cuenta de usuario queda formalmente vinculada al nuevo rol en la base de datos.
  - Todas las sesiones web o móviles que el usuario mantenía abiertas quedan terminadas de inmediato; la próxima petición del usuario resultará en un error HTTP 401 que lo obligará a autenticarse nuevamente para obtener un JWT con los nuevos permisos.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-10 (Protección del rol administrativo): El sistema debe impedir algorítmicamente que la flota se quede sin administradores; la degradación del último administrador activo debe resultar imposible a nivel de base de datos o lógica de negocio.