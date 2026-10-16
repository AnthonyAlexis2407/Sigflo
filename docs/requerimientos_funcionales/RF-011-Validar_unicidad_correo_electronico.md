### RF011: Validar unicidad del correo electrónico institucional
- **Módulo:** M01 — Seguridad, Autenticación y Control de Acceso (RBAC)
- **Actor Principal:** Sistema (Backend / Proceso Automático)
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá verificar en tiempo real durante los procesos de creación o actualización de usuarios que la dirección de correo electrónico institucional suministrada no coincida de forma exacta ni aproximada (sin distinción de mayúsculas y minúsculas) con ninguna otra dirección previamente registrada en la base de datos, garantizando la unicidad absoluta de la identidad de acceso.
- **Precondiciones:**
  1. Se debe invocar una operación de alta (RF004), modificación (RF005) o sondeo previo vía API.
- **Datos de Entrada:**
  - `email`: Cadena de texto representativa del correo electrónico a evaluar.
  - `id_usuario_excluir`: UUIDv4 opcional (utilizado durante la edición para omitir el propio registro del usuario en la comprobación).
- **Datos de Salida:**
  - `codigo_http`: Entero con valor 200 OK.
  - `resultado`: Objeto JSON con la evaluación: `{"disponible": true/false, "email": "cadena_normalizada"}`.
- **Flujo Principal:**
  1. El usuario introduce su correo en el campo correspondiente del formulario frontend; al perder el foco el campo (*onBlur*) o al someter el formulario, se dispara una petición HTTP GET o POST al endpoint de validación `/api/v1/usuarios/validar-email`.
  2. El backend procesa la cadena: elimina espacios en blanco en ambos extremos (`TRIM`) y transforma todos los caracteres a minúsculas (`LOWER`).
  3. Valida la estructura mediante una expresión regular que cumpla el estándar RFC 5322.
  4. El servicio construye la consulta hacia la tabla `USUARIO`:
     - Caso Alta: `SELECT COUNT(*) FROM USUARIO WHERE LOWER(email) = LOWER(:email)`.
     - Caso Edición: `SELECT COUNT(*) FROM USUARIO WHERE LOWER(email) = LOWER(:email) AND id_usuario != :id_usuario_excluir`.
  5. Si el conteo retornado por la base de datos es igual a 0, la dirección se declara disponible (`disponible: true`).
  6. Si el conteo es mayor a 0, se declara no disponible (`disponible: false`).
  7. El backend responde con HTTP 200 OK y el resultado booleano.
  8. Si la respuesta es `disponible: false`, el frontend resalta el campo en rojo y deshabilita el botón de envío, mostrando el mensaje: "Esta dirección de correo ya se encuentra en uso por otro colaborador".
- **Flujos Alternativos:**
  - *4a. Verificación a nivel de base de datos:* En caso de que dos transacciones concurrentes superen simultáneamente la validación lógica, la restricción de clave única (`UNIQUE CONSTRAINT`) a nivel de base de datos sobre `LOWER(email)` captura el conflicto, abortando una de las transacciones y levantando un error que el backend traduce en un código HTTP 409 Conflict.
- **Excepciones:**
  - *3a. Sintaxis de correo no válida:* Si la cadena no pasa el filtro de expresión regular, el sistema retorna HTTP 422 Unprocessable Entity indicando: "El formato de correo electrónico ingresado no es válido".
- **Postcondiciones:**
  - Se impide el registro de correos duplicados antes de comprometer la transacción principal.
- **Reglas de Negocio y Validaciones:**
  - RN-SEG-14 (Índice único insensible a caja): La columna `email` en la base de datos debe contar con un índice funcional único definido como `CREATE UNIQUE INDEX uq_usuario_email_lower ON USUARIO (LOWER(email))`.