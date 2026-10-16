### RF003: Cerrar sesión de usuario e invalidar token activo
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Usuario Autenticado (Cualquier rol)
- **Actores Secundarios:** Capa Middleware de Seguridad, Servidor de Memoria Compartida (Redis), Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un mecanismo explícito de revocación de acceso que invalide de forma inmediata e irreversible la sesión actual del usuario, eliminando o marcando como revocado el refresh token en base de datos y registrando el identificador unívoco (JTI) del access token en una lista de bloqueo en memoria con tiempo de vida finito para impedir su reutilización antes de su expiración cronológica.
- **Precondiciones:**
  1. El usuario debe enviar una petición con una cabecera `Authorization: Bearer <token>` válida.
  2. El token JWT enviado no debe encontrarse previamente expirado ni listado en la lista de bloqueo.
- **Datos de Entrada:**
  - `access_token`: Extraído automáticamente de la cabecera HTTP `Authorization`.
  - `refresh_token`: Cadena enviada en el cuerpo JSON de la solicitud de desconexión o recuperada de la cookie protegida HttpOnly.
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK tras el procesamiento exitoso.
  - `mensaje`: Objeto JSON confirmando el cierre: `{"exito": true, "mensaje": "Sesión revocada exitosamente"}`.
- **Flujo Principal:**
  1. El usuario pulsa la opción "Cerrar Sesión" en la barra de navegación web o en el menú lateral de la app móvil.
  2. El cliente frontend envía una solicitud HTTP POST al endpoint seguro `/api/v1/auth/logout`, adjuntando el Bearer Token en la cabecera y el `refresh_token` en el cuerpo.
  3. El middleware de autorización intercepta la petición, verifica la firma criptográfica del JWT y extrae sus claims internos: `jti` (identificador del token), `sub` (ID de usuario) y `exp` (marca temporal de expiración).
  4. El sistema calcula el tiempo remanente de validez del JWT mediante la sustracción: $\text{TTL}_{\text{restante}} = \text{exp} - \text{timestamp\_actual}$.
  5. Si $\text{TTL}_{\text{restante}} > 0$, el backend almacena la entrada `blacklist:{jti}` en el servidor Redis con un tiempo de expiración fijado exactamente en $\text{TTL}_{\text{restante}}$ segundos.
  6. El sistema toma el `refresh_token` proporcionado, computa su hash SHA-256 y localiza el registro coincidente en la tabla `SESION_USUARIO`.
  7. Modifica el estado del registro actualizando `estado = 'REVOCADO'` y registrando la fecha/hora en `fecha_revocacion`.
  8. El backend responde con HTTP 200 OK y emite cabeceras `Set-Cookie` de limpieza para expirar de inmediato cualquier cookie de sesión en el navegador cliente.
  9. El cliente receptor purga todas las referencias a los tokens y perfil de usuario de su almacenamiento volátil o de estado local.
- **Flujos Alternativos:**
  - *2a. Cierre de sesión en todos los dispositivos (Logout Global):* Si el usuario selecciona "Cerrar sesión en todos los terminales", el sistema ejecuta la revocación no solo del token actual, sino que marca como `REVOCADO` todas las sesiones activas asociadas a su `id_usuario` en la base de datos transaccional e incrementa una versión de sesión global en Redis que invalida retroactivamente cualquier JWT emitido con anterioridad.
- **Excepciones:**
  - *3a. Cabecera Authorization ausente o corrupta:* El sistema aborta la petición y responde con código HTTP 401 Unauthorized indicando: "Token de sesión no suministrado o con formato inválido".
  - *6a. Refresh token no encontrado o previamente revocado:* Si el hash del refresh token no coincide con ninguna sesión activa del usuario, el sistema incluye de igual manera el JWT en la lista negra de Redis por seguridad defensiva y responde con HTTP 200 OK para garantizar la desconexión del cliente.
  - *5a. Falla de conectividad con Redis:* Si el servidor Redis no se encuentra disponible para registrar el JTI en la lista negra, el sistema revoca obligatoriamente el refresh token en la base de datos principal, genera una entrada crítica de log y retorna HTTP 500 indicando indisponibilidad del servicio de invalidación de tokens volátiles.
- **Postcondiciones:**
  - El `access_token` queda inhabilitado; cualquier intento de consumo subsiguiente de endpoints protegidos con dicho token será rechazado por el filtro de seguridad al detectarse su JTI en Redis.
  - El `refresh_token` queda anulado en la persistencia transaccional, bloqueando la posibilidad de generar nuevos tokens de acceso a partir de él.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-05 (Inmutabilidad de la revocación): Un token de actualización revocado no puede reactivarse bajo ninguna circunstancia.
  - RN-SEG-06 (Limpieza de memoria en lista negra): Los identificadores de tokens revocados (JTI) deben registrarse en Redis con un tiempo de expiración estricto igual a su vida remanente para evitar fuga de memoria y crecimiento indefinido del almacén volátil.