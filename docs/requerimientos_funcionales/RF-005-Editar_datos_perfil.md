### RF005: Editar datos de perfil de usuario
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema / Usuario Propietario de la Cuenta
- **Actores Secundarios:** Base de Datos Transaccional, Almacén de Archivos (S3 / Blob Storage para fotos de perfil)
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir la modificación controlada de los atributos de un colaborador registrado, distinguiendo entre la autoedición de datos personales de contacto permitida al propio titular de la cuenta y la modificación de datos contractuales, operativos y de estado asignada de forma exclusiva al Administrador del Sistema.
- **Precondiciones:**
  1. El actor debe contar con una sesión activa.
  2. Si el actor no es Administrador, únicamente debe tener autorización para editar su propio registro (`auth.user_id == target.user_id`).
  3. El usuario a editar debe existir en la base de datos.
- **Datos de Entrada:**
  - `id_usuario`: UUIDv4 del registro destino a modificar.
  - Campos editables por el titular:
    - `telefono`: Cadena numérica de 9 dígitos.
    - `foto_perfil`: Archivo binario de imagen (JPEG/PNG) con tamaño máximo de 2 MB (opcional).
  - Campos editables exclusivamente por el Administrador:
    - `nombres`: Cadena de 2 a 60 caracteres.
    - `apellidos`: Cadena de 2 a 60 caracteres.
    - `email`: Cadena en formato de correo electrónico institucional.
    - `telefono`: Cadena de 9 dígitos.
    - `estado`: Enumerador ('ACTIVO', 'INACTIVO', 'SUSPENDIDO').
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `usuario_actualizado`: Objeto JSON serializado con los atributos modificados y la marca temporal de actualización `fecha_modificacion`.
- **Flujo Principal:**
  1. El actor accede al formulario de edición de perfil desde la consola administrativa o desde su vista de cuenta personal.
  2. El cliente frontend envía una petición HTTP PATCH o PUT hacia `/api/v1/usuarios/{id_usuario}` conteniendo únicamente los campos que han sufrido alteraciones.
  3. El middleware de autorización intercepta la petición y valida los privilegios del actor:
     - Si el actor posee `ROLE_ADMIN`, se autoriza la modificación de cualquier campo permitido.
     - Si el actor no es Administrador, se valida que el `id_usuario` de la URL coincida estrictamente con el claim `sub` de su token JWT y que la petición no contenga campos restringidos (`estado`, `email`, `rol`).
  4. Si la solicitud incluye una nueva imagen de perfil, se valida el tipo MIME (JPEG/PNG), se procesa el recorte/optimización y se transfiere al almacenamiento de objetos en la nube, obteniendo su URL pública firmada.
  5. Si el correo institucional fue modificado por el Administrador, el sistema verifica que la nueva dirección no esté en uso por otra cuenta (RF011).
  6. El sistema ejecuta una sentencia de actualización atómica en la tabla `USUARIO`, asentando los nuevos valores y actualizando la columna `fecha_modificacion` con la marca temporal actual del servidor.
  7. Se registra un asiento de auditoría en la tabla `LOG_AUDITORIA` con los valores previos y los nuevos valores para cada campo modificado, junto al identificador del usuario que realizó la operación.
  8. El backend responde con HTTP 200 OK y la entidad de usuario actualizada.
- **Flujos Alternativos:**
  - *3a. Actualización parcial exitosa:* Si solo se envía el atributo `telefono`, el sistema construye una consulta dinámica que actualiza únicamente dicho campo, omitiendo el procesamiento de otros atributos.
- **Excepciones:**
  - *3b. Violación de privilegios de edición:* Si un usuario con rol distinto a Administrador intenta mutar su propio `estado`, `email` o `id_rol`, el sistema aborta la operación y retorna HTTP 403 Forbidden: "No cuenta con privilegios para modificar atributos restringidos de su perfil".
  - *5a. Conflicto por duplicidad de email:* Si el nuevo correo electrónico asignado por el Administrador ya pertenece a otro registro, se cancela la transacción y se retorna HTTP 409 Conflict: "El nuevo correo electrónico ya se encuentra registrado".
  - *4a. Archivo de imagen inválido o excedido en peso:* Si la foto de perfil supera 2 MB o no es un formato de imagen permitido, se devuelve HTTP 415 Unsupported Media Type: "Formato de imagen no compatible o tamaño superior al límite establecido (2 MB)".
- **Postcondiciones:**
  - Los datos del usuario en la base de datos reflejan las modificaciones aprobadas.
  - Si el Administrador conmutó el estado del usuario a 'INACTIVO', se revocan de forma inmediata todas sus sesiones concurrentes mediante el mecanismo de RF003.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-09 (Restricción de auto-modificación de estado): Ningún usuario, independientemente de su nivel de privilegios, podrá modificar su propio estado operativo (un Administrador no puede inactivarse a sí mismo).