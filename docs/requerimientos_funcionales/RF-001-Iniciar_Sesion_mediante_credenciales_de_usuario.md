### RF001: Iniciar sesión mediante credenciales de usuario
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Usuario del Sistema (Administrador, Coordinador de Operaciones, Jefe de Taller, Conductor)
- **Actores Secundarios:** Servicio de Autenticación, Base de Datos Transaccional, Servidor de Caché (Redis)
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá proveer un mecanismo seguro de autenticación centralizada que capture, transmita y valide las credenciales institucionales de acceso (correo electrónico corporativo y contraseña en texto plano cifrada en tránsito) para verificar la identidad del personal operativo y directivo antes de conceder acceso a los módulos protegidos del software.
- **Precondiciones:**
  1. El usuario debe haber sido previamente dado de alta en la entidad de persistencia `USUARIO` por un Administrador.
  2. La cuenta de usuario debe encontrarse con el flag `estado = 'ACTIVO'` y no presentar bloqueo temporal por intentos fallidos.
  3. El canal de comunicación debe operar estrictamente bajo el protocolo HTTPS/TLS 1.3.
- **Datos de Entrada:**
  - `email`: Cadena de texto que represente una dirección de correo válida según sintaxis RFC 5322, no nula, sin espacios en blanco en extremos (trim).
  - `password`: Cadena de texto en texto plano con longitud mínima de 8 y máxima de 64 caracteres enviada en el cuerpo de una petición POST.
- **Datos de Salida:**
  - `codigo_http`: Entero indicando el resultado de la transacción (200 OK, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 429 Too Many Requests).
  - `access_token`: Token criptográfico JWT firmado en formato compacto (String).
  - `refresh_token`: Identificador opaco criptográficamente aleatorio para renovación de sesión (String).
  - `user_profile`: Objeto JSON serializado con los atributos: `id_usuario` (UUIDv4), `nombres` (String), `apellidos` (String), `email` (String), `rol` (String con el nombre canónico del rol asignado), `permisos` (Arreglo de Strings con los slugs de autorización).
- **Flujo Principal:**
  1. El usuario accede al formulario de autenticación en la aplicación web o móvil, introduce su dirección de correo corporativo junto a su contraseña y presiona el botón "Iniciar Sesión".
  2. El cliente frontend sanitiza las entradas y construye una solicitud HTTP POST dirigida al endpoint seguro `/api/v1/auth/login`.
  3. El backend intercepta la solicitud y valida que los campos obligatorios se encuentren presentes y cumplan las reglas sintácticas básicas.
  4. El servicio consulta la base de datos para localizar el registro del usuario cuyo correo coincida de forma exacta e insensible a mayúsculas/minúsculas (`LOWER(email)`).
  5. El sistema verifica que la cuenta no se encuentre suspendida, inactiva o con bloqueo temporal por tasa de intentos fallidos.
  6. El subsistema de seguridad recupera el hash criptográfico almacenado en el atributo `password_hash` y lo compara frente a la contraseña ingresada mediante la función de verificación de BCrypt o Argon2id.
  7. Confirmada la equivalencia de credenciales, el sistema invoca al componente generador de tokens (RF002), resetea a 0 el contador de intentos fallidos en Redis y registra la marca temporal actual en el campo `ultimo_login`.
  8. El servidor responde al cliente con código HTTP 200 OK, adjuntando en el cuerpo JSON el token de acceso, el token de actualización y la estructura de perfil del usuario.
- **Flujos Alternativos:**
  - *3a. Entrada sintácticamente inválida:* Si el correo carece de estructura válida o la contraseña está vacía, el servidor aborta la evaluación y retorna HTTP 400 Bad Request con el mensaje: "Parámetros de autenticación inválidos o incompletos".
  - *5a. Cuenta en estado Inactivo:* Si el registro existe pero `estado = 'INACTIVO'`, el backend interrumpe la autenticación y devuelve HTTP 403 Forbidden indicando: "La cuenta de usuario se encuentra suspendida o deshabilitada".
  - *5b. Cuenta temporalmente bloqueada:* Si la clave de bloqueo en Redis para la IP o usuario se encuentra activa por superar el umbral de intentos fallidos, el sistema retorna HTTP 429 Too Many Requests indicando el tiempo en segundos que el usuario debe esperar antes de reintentar.
- **Excepciones:**
  - *4a. Correo no registrado:* Si no se encuentra ningún usuario con dicho correo, el sistema simula un retardo aleatorio de hashing para evitar ataques de temporización (timing attacks) y retorna HTTP 401 Unauthorized con el mensaje genérico: "Credenciales de acceso incorrectas".
  - *6a. Contraseña incorrecta:* Si el hash no coincide, el sistema incrementa en 1 el contador de fallos asociado al usuario en Redis con un tiempo de expiración (TTL) de 900 segundos. Si el contador alcanza el valor de 5 intentos, establece una clave de bloqueo y retorna HTTP 401 Unauthorized con el mensaje: "Credenciales de acceso incorrectas".
  - *7a. Caída de conexión con base de datos o Redis:* El sistema atrapa la excepción de persistencia, genera un log de nivel ERROR en el servidor y retorna HTTP 500 Internal Server Error con el mensaje: "Servicio de autenticación no disponible temporalmente".
- **Postcondiciones:**
  - Se genera una sesión activa reconocida por el sistema mediante el access token emitido.
  - El frontend almacena el access token en memoria volátil de la aplicación y el refresh token en almacenamiento seguro/cookie HttpOnly según la plataforma.
  - Se registra un evento en la bitácora de auditoría con la IP de origen, el User-Agent y el identificador del usuario autenticado.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-01 (Mensajes de error ambiguos): Ante cualquier fallo de credenciales (usuario inexistente o contraseña errónea), el sistema debe emitir exactamente la misma respuesta genérica para impedir la enumeración de usuarios válidos.
  - RN-SEG-02 (Mitigación de fuerza bruta): Cinco (5) intentos fallidos consecutivos de contraseña en una ventana de 15 minutos provocarán el bloqueo automático de autenticación para dicha cuenta durante un periodo estricto de 15 minutos.