### RF019: Validar longitud y unicidad del número de VIN (17 caracteres)
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Sistema (Backend / Frontend)
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá auditar que el Número de Identificación Vehicular (VIN/Chasis) introducido esté estructurado conforme a la norma internacional ISO 3779 (exactamente 17 caracteres alfanuméricos con exclusión estricta de las letras I, O, Q para evitar ambigüedades visuales con números) y verificar su unicidad en la base de datos de la empresa.
- **Precondiciones:**
  1. Solicitud emitida en el registro o consulta de una unidad vehicular.
- **Datos de Entrada:**
  - `vin`: Cadena alfanumérica de 17 caracteres.
  - `id_unidad_excluir`: UUIDv4 opcional[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON: `{"vin_valido": true/false, "disponible": true/false, "vin_normalizado": "..."}`.
- **Flujo Principal:**
  1. El Administrador digita el número de VIN en el formulario correspondiente.
  2. El sistema frontend convierte todos los caracteres a mayúsculas y evalúa la expresión regular: `^[A-HJ-NPR-Z0-9]{17}$`.
  3. Si contiene 17 caracteres pero incluye las letras 'I', 'O' o 'Q', resalta el error específico: "El VIN no debe contener las letras I, O ni Q según norma ISO 3779".
  4. El frontend envía la consulta de unicidad al endpoint `/api/v1/flota/validar-vin?vin={vin}`.
  5. El backend ejecuta la validación sintáctica y corre la consulta SQL: `SELECT COUNT(*) FROM UNIDAD_VEHICULAR WHERE vin = :vin`[cite: 1].
  6. Si el resultado es cero, responde confirmando disponibilidad; de lo contrario, notifica duplicidad.
- **Flujos Alternativos:**
  - *2a. Verificación del dígito verificador (Check Digit):* Si se configura el flag de alta rigurosidad, el sistema calcula el dígito verificador del noveno carácter del VIN mediante el algoritmo estándar de ponderación matemática y pesos por posición, advirtiendo al usuario si el dígito calculado difiere del provisto.
- **Excepciones:**
  - *2b. Longitud diferente a 17 caracteres:* El sistema bloquea el guardado e indica: "El número VIN debe contener exactamente 17 caracteres alfanuméricos".
- **Postcondiciones:**
  - Garantía de conformidad del identificador global del chasis del vehículo.
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-07: La tabla `UNIDAD_VEHICULAR` mantendrá una restricción de unicidad estricta sobre el atributo `vin` (`CONSTRAINT uq_unidad_vin UNIQUE (vin)`)[cite: 1].