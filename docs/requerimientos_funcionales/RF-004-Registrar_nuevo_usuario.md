### RF004: Registrar nuevo usuario en el sistema
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Servicio de Correo Electrónico Institucional (SMTP / API Transaccional), Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer una interfaz y servicio administrativo que permita registrar y dar de alta de forma individual a los colaboradores de la empresa, capturando sus datos de identidad civil, información de contacto, credenciales provisionales y asignándoles un rol operativo inicial dentro de la jerarquía del software.
- **Precondiciones:**
  1. El Administrador que realiza la operación debe tener sesión iniciada y poseer el permiso `usuarios:crear`.
  2. El catálogo de roles (`ROL`) debe encontrarse previamente poblado y contener al menos los perfiles operativos base.
- **Datos de Entrada:**
  - `nombres`: Cadena de texto alfabética, longitud de 2 a 60 caracteres, obligatoria.
  - `apellidos`: Cadena de texto alfabética, longitud de 2 a 60 caracteres, obligatoria.
  - `tipo_documento`: Enumerador ('DNI', 'CARNET_EXTRANJERIA'), obligatorio.
  - `numero_documento`: Cadena numérica exacta de 8 dígitos para DNI o hasta 12 alfanuméricos para CE, obligatoria.
  - `email`: Cadena de texto con formato de correo institucional, única en el sistema, obligatoria.
  - `telefono`: Cadena numérica de 9 dígitos comenzando por el dígito 9 (formato móvil Perú), obligatoria.
  - `id_rol`: Identificador único (UUIDv4 o Integer) correspondiente a un rol activo del sistema, obligatorio.
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 201 Created tras el alta exitosa.
  - `usuario_creado`: Objeto JSON con la información persistida: `id_usuario` (UUIDv4), `nombres`, `apellidos`, `email`, `rol_nombre`, `estado` ('PENDIENTE_ACTIVACION'), `fecha_creacion`.
- **Flujo Principal:**
  1. El Administrador accede al submódulo "Administración de Usuarios", pulsa el botón "Nuevo Colaborador" y se despliega el formulario de captura.
  2. El Administrador diligencia los datos personales, de contacto y selecciona el rol del listado desplegable.
  3. Al presionar "Registrar Usuario", el cliente envía una solicitud HTTP POST al endpoint `/api/v1/usuarios`.
  4. El backend valida la estructura de los campos conforme a las reglas de validación de esquemas (JSON Schema).
  5. Se comprueba que el `numero_documento` y el `email` no existan en ningún registro previo de la base de datos (RF011).
  6. El sistema genera una contraseña criptográficamente segura y pseudoaleatoria de 12 caracteres (incluyendo mayúsculas, minúsculas, números y símbolos especiales).
  7. Se procesa la contraseña generada a través del algoritmo Argon2id (o BCrypt con factor de costo 12) para obtener su hash correspondiente.
  8. Se inserta el nuevo registro en la tabla `USUARIO` con los datos suministrados, el hash de contraseña, el rol asignado y el estado inicial fijado en `PENDIENTE_ACTIVACION`.
  9. Se genera un token de un solo uso para activación de cuenta con vigencia de 24 horas y se persiste en Redis.
  10. El sistema encola un evento asíncrono en el servicio de mensajería para remitir un correo electrónico al nuevo usuario conteniendo la bienvenida, su contraseña temporal y el enlace de primer acceso para activación obligatoria.
  11. Se genera un registro inmutable en la bitácora de auditoría detallando la identidad del Administrador, fecha, hora y el ID del usuario dado de alta.
  12. El servidor responde con código HTTP 201 Created y el cuerpo JSON descriptivo del nuevo colaborador.
- **Flujos Alternativos:**
  - *10a. Falla temporal en el servicio de correo:* Si el despachador SMTP no responde tras 3 intentos, el usuario se crea en base de datos pero el sistema registra una tarea en la cola de reintentos (*dead-letter queue*) y notifica en la respuesta al Administrador: "Usuario creado. El correo de activación se encuentra en cola de reenvío".
- **Excepciones:**
  - *5a. Documento de identidad ya registrado:* Si el `numero_documento` coincide con un registro preexistente, el sistema bloquea la transacción y responde con HTTP 409 Conflict: "El documento de identidad ingresado ya se encuentra registrado en el sistema".
  - *5b. Correo institucional ya registrado:* Si el `email` coincide con otro usuario (incluso en estado inactivo), se retorna HTTP 409 Conflict: "El correo electrónico institucional ya se encuentra asociado a otra cuenta".
  - *4a. Rol inexistente o inactivo:* Si el `id_rol` no figura en el catálogo o se encuentra deshabilitado, se retorna HTTP 422 Unprocessable Entity: "El rol seleccionado no es válido para asignación".
- **Postcondiciones:**
  - Se crea la entidad de persistencia del nuevo usuario con estado `PENDIENTE_ACTIVACION`.
  - El usuario queda impedido de iniciar sesión de forma operativa regular hasta que ejecute el flujo de primer cambio de contraseña.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-07 (Unicidad estricta): No pueden coexistir dos usuarios con el mismo número de documento de identidad ni con la misma dirección de correo electrónico institucional en toda la base de datos.
  - RN-SEG-08 (Complejidad de contraseñas provisionales): La contraseña aleatoria temporal debe incluir al menos una letra mayúscula, una letra minúscula, un dígito numérico y un carácter especial (`@, #, $, %, &, *`).