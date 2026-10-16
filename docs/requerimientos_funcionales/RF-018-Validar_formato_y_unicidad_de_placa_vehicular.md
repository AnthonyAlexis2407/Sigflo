### RF018: Validar formato y unicidad de la placa vehicular (sintaxis MTC)
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Sistema (Backend / Frontend)
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá verificar en tiempo real durante la captura y el procesamiento de solicitudes que la placa vehicular introducida cumpla estrictamente con la expresión regular y sintaxis del Registro de Propiedad Vehicular del MTC del Perú (tres caracteres alfanuméricos, un guion intermedio y tres caracteres alfanuméricos) y comprobar su inexistencia en la flota activa.
- **Precondiciones:**
  1. Solicitud disparada por alta vehicular (RF013), edición o sondeo vía API.
- **Datos de Entrada:**
  - `placa`: Cadena de texto a evaluar.
  - `id_unidad_excluir`: UUIDv4 opcional para excluir el propio registro durante ediciones[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON: `{"formato_valido": true/false, "disponible": true/false, "placa_normalizada": "AAA-123"}`.
- **Flujo Principal:**
  1. El usuario introduce la placa en el formulario de la interfaz.
  2. El frontend transforma automáticamente el texto a mayúsculas y remueve espacios en blanco (`placa.trim().toUpperCase()`).
  3. Se evalúa la cadena contra la expresión regular oficial: `^[A-Z0-9]{3}-[A-Z0-9]{3}$`.
  4. Si no coincide con el patrón, el cliente marca el campo en rojo y bloquea el avance indicando: "Formato de placa inválido. Ejemplo requerido: T6C-964".
  5. Al cumplir la sintaxis, el cliente envía petición HTTP GET a `/api/v1/flota/validar-placa?placa={placa}`.
  6. El backend repite la validación por expresión regular por seguridad defensiva.
  7. Ejecuta la consulta SQL: `SELECT COUNT(*) FROM UNIDAD_VEHICULAR WHERE placa = :placa` (agregando exclusión de ID si corresponde)[cite: 1].
  8. Si el conteo es 0, retorna `disponible: true`.
  9. Si el conteo es >= 1, retorna `disponible: false`.
  10. El frontend expone visualmente un check verde o una advertencia de placa duplicada.
- **Flujos Alternativos:**
  - *2a. Formato sin guion:* Si el usuario ingresa 6 caracteres seguidos (ej. "T6C964"), el frontend inserta automáticamente el guion en la cuarta posición ("T6C-964") facilitando la experiencia de usuario.
- **Excepciones:**
  - *6a. Intento de omisión de validación:* Si se envía al backend una placa no conforme mediante una petición directa por API, el backend responde con HTTP 422 Unprocessable Entity rechazando la carga útil.
- **Postcondiciones:**
  - Validación de integridad previa al guardado en persistencia.
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-06: La columna `placa` en la tabla `UNIDAD_VEHICULAR` debe poseer una restricción única a nivel de esquema (`CONSTRAINT uq_unidad_placa UNIQUE (placa)`)[cite: 1].