### RF007: Inactivar cuenta de usuario
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Servidor de Sesiones (Redis), Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir conmutar el estado operativo de una cuenta de usuario a 'INACTIVO' (baja lógica), garantizando la inhabilitación inmediata de sus credenciales de acceso, la terminación fulminante de sus sesiones concurrentes y la prohibición de asignación en procesos de la flota, preservando de forma intacta su historial transaccional en la base de datos.
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y privilegios de desactivación de personal.
  2. La cuenta del colaborador a inactivar existe y se encuentra en estado 'ACTIVO' o 'PENDIENTE_ACTIVACION'.
- **Datos de Entrada:**
  - `id_usuario`: UUIDv4 del usuario a desactivar.
  - `motivo_inactivacion`: Cadena de texto obligatoria (longitud mínima 10 caracteres) consignando la causal administrativa (ej. cese laboral, renuncia, suspensión preventiva).
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `confirmacion`: Objeto JSON indicando `id_usuario`, `nuevo_estado` ('INACTIVO'), `fecha_inactivacion` y `sesiones_anuladas`.
- **Flujo Principal:**
  1. El Administrador ubica al usuario en el listado de personal y selecciona la opción "Dar de Baja / Inactivar".
  2. El sistema despliega una ventana de confirmación requiriendo el ingreso mandatorio del motivo de la inactivación.
  3. El Administrador completa el motivo y confirma la acción.
  4. El frontend despacha una solicitud HTTP POST hacia `/api/v1/usuarios/{id_usuario}/inactivar`.
  5. El backend comprueba que el usuario a inactivar no sea el propio Administrador en sesión.
  6. El sistema verifica que el usuario no sea el único Administrador activo del sistema.
  7. Se inicia una transacción que actualiza en la tabla `USUARIO` los campos `estado = 'INACTIVO'`, `motivo_baja = motivo_inactivacion` y `fecha_baja = NOW()`.
  8. El subsistema de seguridad consulta todas las sesiones asociadas a dicho usuario en la tabla `SESION_USUARIO` y conmuta su estado a `REVOCADO`.
  9. Se agregan los identificadores de tokens de acceso activos (JTI) a la lista negra en memoria de Redis con expiración equivalente a su vigencia restante.
  10. Se asienta el evento en la bitácora de auditoría inmutable.
  11. Se ejecuta el COMMIT de la transacción.
  12. El servidor responde al cliente con HTTP 200 OK y el resumen de la baja lógica efectuada.
- **Flujos Alternativos:**
  - *1a. Reactivación de cuenta previamente inactivada:* Si el Administrador selecciona una cuenta en estado 'INACTIVO', el sistema ofrece el flujo inverso ("Reactivar Cuenta"), el cual, previa justificación, restituye el `estado = 'ACTIVO'`, permitiendo nuevamente la autenticación sin alterar contraseñas ni historiales.
- **Excepciones:**
  - *5a. Intento de auto-inactivación:* Si el Administrador intenta darse de baja a sí mismo, el sistema detiene la ejecución y devuelve HTTP 400 Bad Request: "Acción no permitida: No puede inactivar su propia cuenta de usuario".
  - *6a. Último administrador activo:* Si el usuario a inactivar es el único administrador con estado activo, se retorna HTTP 409 Conflict: "No es posible inactivar al único administrador activo de la plataforma".
  - *7a. Usuario asignado como conductor en servicio en curso:* Si el usuario ostenta el rol Conductor y se encuentra asignado a una unidad que figura en estado 'EN_RUTA', el sistema devuelve HTTP 412 Precondition Failed: "No se puede inactivar al conductor porque se encuentra actualmente al volante de un viaje en tránsito. Reasigne la unidad antes de proceder".
- **Postcondiciones:**
  - El usuario queda en estado `INACTIVO` en la base de datos; cualquier intento posterior de login mediante RF001 será denegado.
  - Todas las sesiones web y móviles activas del colaborador son invalidadas en tiempo real.
  - El usuario deja de aparecer en los selectores operativos de asignación de rutas y turnos de taller.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-11 (Prohibición de borrado físico): Queda estrictamente vedado el uso de sentencias SQL `DELETE` sobre la tabla de usuarios. La baja de cualquier colaborador debe gestionarse invariablemente mediante baja lógica para preservar la integridad referencial histórica con órdenes de trabajo, rutas y telemetría.