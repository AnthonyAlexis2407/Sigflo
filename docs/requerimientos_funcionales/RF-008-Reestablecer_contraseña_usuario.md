### RF008: Restablecer contraseña de usuario
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Usuario (Cualquier rol) / Administrador del Sistema
- **Actores Secundarios:** Servicio de Correo Electrónico (SMTP), Almacén Volátil (Redis), Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá ofrecer un mecanismo autoservicio y asistido para el restablecimiento de contraseñas olvidadas o caducadas mediante la generación y despacho de un token criptográfico de un solo uso con expiración temporal corta enviado al correo institucional del solicitante, permitiendo registrar una nueva clave que cumpla las directrices de complejidad técnica.
- **Precondiciones:**
  1. El usuario debe conocer la dirección de correo electrónico institucional asociada a su cuenta.
  2. La cuenta debe encontrarse en estado 'ACTIVO' o 'PENDIENTE_ACTIVACION'.
- **Datos de Entrada:**
  - *Fase 1 (Solicitud):* `email` institucional (String).
  - *Fase 2 (Confirmación):* 
    - `token_restablecimiento`: Cadena alfanumérica criptosegura recibida por correo.
    - `nueva_contrasena`: Cadena de texto plano con longitud de 8 a 64 caracteres.
    - `confirmacion_contrasena`: Cadena idéntica a la nueva contraseña para validación de paridad.
- **Datos de Salida:**
  - *Fase 1:* Código HTTP 200 OK con mensaje genérico: "Si el correo corresponde a una cuenta activa, se ha enviado un enlace de recuperación".
  - *Fase 2:* Código HTTP 200 OK confirmando la actualización exitosa de la clave.
- **Flujo Principal:**
  1. El usuario hace clic en el enlace "¿Olvidó su contraseña?" en la interfaz de login.
  2. El sistema presenta un campo donde el usuario ingresa su correo electrónico corporativo y pulsa "Enviar enlace".
  3. El frontend despacha una petición HTTP POST hacia `/api/v1/auth/recuperar-password`.
  4. El backend busca el correo de forma insensible a mayúsculas en la tabla `USUARIO`.
  5. Si el usuario existe y está activo, genera una cadena criptográficamente aleatoria de 32 bytes en formato hexadecimal (`token_restablecimiento`).
  6. El sistema almacena en Redis la clave `password_reset:{token_restablecimiento}` conteniendo el `id_usuario`, configurando un tiempo de expiración (TTL) estricto de 900 segundos (15 minutos).
  7. El backend encola el envío de un correo electrónico institucional conteniendo un enlace con el parámetro de consulta: `https://app.transporte.pe/reset-password?token=TOKEN_HEX`.
  8. El usuario hace clic en el enlace recibido en su bandeja, abriéndose la vista de cambio de clave en el navegador.
  9. El usuario ingresa su nueva contraseña y su confirmación, presionando "Actualizar Contraseña".
  10. El cliente envía una petición HTTP POST a `/api/v1/auth/confirmar-password` adjuntando el token y la nueva clave.
  11. El backend valida en Redis la existencia del token; si existe, extrae el `id_usuario` y valida que la nueva contraseña cumpla la política de complejidad y coincida con el campo de confirmación.
  12. Se procesa la nueva clave mediante Argon2id o BCrypt (costo 12) generando el nuevo hash.
  13. Se actualiza el atributo `password_hash` en la tabla `USUARIO`, se conmuta el estado a `ACTIVO` (en caso estuviera en `PENDIENTE_ACTIVACION`) y se actualiza `fecha_cambio_password = NOW()`.
  14. El sistema elimina de Redis el token de restablecimiento utilizado para impedir su reutilización.
  15. Se revoca cualquier sesión activa previa que pudiera existir en la tabla `SESION_USUARIO` para ese usuario.
  16. El servidor retorna código HTTP 200 OK y redirige al usuario a la vista de login.
- **Flujos Alternativos:**
  - *2a. Restablecimiento forzado por Administrador:* El Administrador puede pulsar "Generar reseteo de clave" desde la ficha del usuario. El sistema genera una contraseña temporal de un solo uso que obliga al cambio en el siguiente inicio de sesión.
- **Excepciones:**
  - *4a. Correo no registrado o cuenta inactiva:* Para evitar enumeración de cuentas, el sistema responde exactamente con el mismo mensaje de éxito de la Fase 1 (HTTP 200 OK), pero omite la generación del token y el envío de correo.
  - *11a. Token expirado o inexistente:* Si el usuario intenta usar el enlace después de 15 minutos o altera el token, el sistema retorna HTTP 400 Bad Request: "El enlace de recuperación ha expirado o no es válido. Solicite uno nuevo".
  - *11b. Incumplimiento de la política de contraseñas:* Si la nueva clave no contiene mayúsculas, minúsculas, números o caracteres especiales, se responde con HTTP 422 Unprocessable Entity detallando los requisitos faltantes.
  - *11c. Coincidencia con contraseña anterior:* Si el hash de la nueva contraseña coincide con el hash actual almacenado, se rechaza la solicitud indicando: "La nueva contraseña debe ser distinta a la utilizada actualmente".
- **Postcondiciones:**
  - La contraseña queda actualizada en la base de datos de manera irreversible en reposo.
  - El token de restablecimiento queda eliminado de Redis.
  - Todas las sesiones previas quedan canceladas, requiriendo autenticación limpia con la nueva credencial.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-12 (Vigencia del token de reseteo): El token de restablecimiento no podrá tener una vigencia superior a 15 minutos (900 segundos) y debe ser invalidado inmediatamente tras su primer uso exitoso.
  - RN-SEG-13 (Política de complejidad de contraseñas): La contraseña debe contener al menos 8 caracteres, al menos una letra mayúscula, una minúscula, un dígito y un carácter especial (`!@#$%^&*()_+-=[]{}|;:,.<>?`).