### RF002: Validar credenciales de acceso y generar token JWT
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Servicio de Autenticación (Proceso Interno del Sistema)
- **Actores Secundarios:** Motor de Persistencia (Base de Datos Transaccional / Redis)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El subsistema de autorización deberá construir, firmar digitalmente y emitir un par desacoplado de tokens criptográficos (un token de acceso de corta duración de tipo JSON Web Token y un token de actualización de sesión de larga duración con persistencia indexada) tras la verificación satisfactoria de las credenciales de un usuario.
- **Precondiciones:**
  1. El módulo de verificación de identidad ha comprobado la autenticidad de las credenciales del usuario en RF001.
  2. La clave privada asimétrica RSA/ECDSA del servidor se encuentra cargada y accesible en el almacén de claves criptográficas en memoria.
- **Datos de Entrada:**
  - `id_usuario`: Identificador único global (UUIDv4) del usuario verificado.
  - `nombre_rol`: Cadena con el rol canónico asignado ('ROLE_ADMIN', 'ROLE_OPERACIONES', 'ROLE_TALLER', 'ROLE_CONDUCTOR').
  - `permisos_lista`: Arreglo estructurado de identificadores de permisos asociados al rol.
  - `ip_cliente`: Dirección IPv4/IPv6 de la terminal que originó la petición de acceso.
  - `user_agent`: Cabecera de texto que identifica el software y plataforma cliente.
- **Datos de Salida:**
  - `access_token`: Cadena codificada en Base64URL compuesta por tres segmentos separados por puntos (Cabecera, Carga Útil, Firma Criptográfica).
  - `refresh_token`: Cadena hexadecimal o UUID criptosegura generada mediante un generador pseudoaleatorio de grado criptográfico (CSPRNG).
  - `expiracion_access`: Marca de tiempo UNIX en segundos que señala el fin de vigencia del token de acceso (epoch UTC).
- **Flujo Principal:**
  1. El servicio de autenticación recibe la orden interna de generación de sesión para el `id_usuario`.
  2. Construye la cabecera (Header) del JWT estableciendo el algoritmo de firma (`alg: "RS256"`) y el tipo de token (`typ: "JWT"`).
  3. Estructura la carga útil (Payload) del JWT incorporando los claims estándar y propietarios:
     - `iss` (Emisor): URI identificador del servicio de autenticación.
     - `sub` (Sujeto): `id_usuario`.
     - `aud` (Audiencia): URI de la plataforma del sistema.
     - `iat` (Emitido en): Marca temporal actual en segundos UTC.
     - `exp` (Expiración): Marca temporal actual más 3600 segundos (exactamente 60 minutos de validez).
     - `jti` (Identificador del Token): UUIDv4 único generado para este token de acceso.
     - `role`: Valor de `nombre_rol`.
     - `permissions`: Lista de slugs de permisos funcionales.
  4. Aplica la firma criptográfica sobre la cadena codificada de cabecera y payload utilizando la clave privada del servidor.
  5. Genera una cadena aleatoria criptosegura de 64 bytes para fungir como `refresh_token`.
  6. Aplica una función de dispersión SHA-256 sobre el `refresh_token` y persiste el hash resultante en la tabla `SESION_USUARIO` asociándolo al `id_usuario`, `ip_cliente`, `user_agent`, fecha de emisión y fecha de expiración fijada en 7 días calendario.
  7. Retorna la estructura empaquetada con `access_token`, `refresh_token` y metadatos de expiración al flujo llamador.
- **Flujos Alternativos:**
  - *4a. Regeneración por rotación de tokens:* Si la solicitud proviene de un flujo de refresco de sesión válido, el sistema emite un nuevo `access_token` y genera un nuevo `refresh_token`, invalidando de forma simultánea el `refresh_token` previo utilizado en la transacción (Rotación Obligatoria de Refresh Tokens).
- **Excepciones:**
  - *2a. Falla de lectura de la clave criptográfica privada:* Si el subsistema criptográfico no puede recuperar la clave de firma, se cancela la transacción, se registra un error fatal de infraestructura y se aborta el inicio de sesión devolviendo HTTP 500 Internal Server Error.
  - *6a. Error de persistencia en la tabla de sesiones:* Si la inserción del hash del `refresh_token` falla por bloqueo o indisponibilidad de la base de datos, se descarta el JWT generado y se responde con HTTP 503 Service Unavailable.
- **Postcondiciones:**
  - El usuario posee un token JWT firmado que certifica su identidad y privilegios ante todos los endpoints protegidos de la API.
  - La sesión queda formalmente indexada en la tabla `SESION_USUARIO` para posibilitar auditoría y revocación remota anticipada.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-03 (Vigencia máxima del Access Token): El tiempo de expiración del access token no debe superar bajo ninguna circunstancia los 60 minutos (3600 segundos) desde su instante de emisión.
  - RN-SEG-04 (Protección de Refresh Tokens en reposo): Los refresh tokens nunca se almacenarán en texto plano en la base de datos; su persistencia se realizará exclusivamente en forma de resumen criptográfico (hash SHA-256).