### RF013: Registrar unidad vehicular
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Administrador registrar de manera individual cada unidad vehicular (ómnibus interprovincial) que compone la flota de la empresa, capturando sus especificaciones técnicas de fábrica, parámetros de homologación del Ministerio de Transportes y Comunicaciones (MTC), capacidad de carga/pasajeros y kilometraje inicial acumulado para su incorporación formal en el inventario operativo[cite: 1].
- **Precondiciones:**
  1. El Administrador cuenta con sesión iniciada y posee el permiso `flota:crear`.
  2. La placa y el VIN no deben encontrarse registrados previamente en la base de datos[cite: 1].
- **Datos de Entrada:**
  - `placa`: Cadena de texto alfanumérica en formato oficial peruano (ej. "T6C-964"), obligatoria[cite: 1].
  - `vin`: Número de Identificación Vehicular alfanumérico exacto de 17 caracteres, obligatorio.
  - `marca`: Cadena de texto (ej. "Scania", "Volvo", "Mercedes-Benz"), obligatoria.
  - `modelo`: Cadena de texto (ej. "K410", "B450R"), obligatoria.
  - `ano_fabricacion`: Entero de 4 dígitos (entre 2005 y el año actual + 1), obligatorio.
  - `tipo_carroceria`: Enumerador ('UN_PISO', 'DOS_PISOS', 'MIXTO'), obligatorio.
  - `configuracion_ejes`: Enumerador ('4x2', '6x2', '6x4', '8x2'), obligatorio.
  - `capacidad_pasajeros`: Entero positivo (entre 20 y 70 asientos), obligatorio.
  - `kilometraje_inicial`: Número decimal no negativo en kilómetros, obligatorio.
  - `capacidad_tanque_gal`: Número decimal positivo representativo de galones diésel.
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - `unidad_creada`: Objeto JSON con los datos registrados, `id_unidad` (UUIDv4)[cite: 1], `estado` ('DISPONIBLE') y marca de tiempo `fecha_registro`.
- **Flujo Principal:**
  1. El Administrador ingresa al módulo de Flota y presiona el botón "Nueva Unidad Vehicular".
  2. El frontend despliega el formulario validando localmente las expresiones regulares de placa y VIN.
  3. El usuario completa los datos técnicos solicitados y presiona "Guardar Unidad".
  4. El frontend envía una solicitud HTTP POST al endpoint `/api/v1/flota/unidades`.
  5. El backend valida la presencia y tipos de datos de todos los campos obligatorios.
  6. El sistema ejecuta las validaciones de unicidad de placa (RF018) y VIN (RF019).
  7. Se inicia una transacción en la base de datos relacional y se inserta el registro en la tabla `UNIDAD_VEHICULAR` con `estado = 'DISPONIBLE'`[cite: 1].
  8. Se inserta un registro inicial en la tabla `HISTORICO_ODOMETRO` con el valor de `kilometraje_inicial`, fecha actual y fuente 'ALTA_VEHICULO'.
  9. Se registra el evento en la bitácora de auditoría inmutable con el usuario actuante.
  10. Se confirma la transacción (COMMIT) y el servidor retorna HTTP 201 Created junto a los datos del bus[cite: 1].
- **Flujos Alternativos:**
  - *6a. Vehículo previamente dado de baja:* Si la placa ya existió pero se encuentra inactiva/dada de baja, el sistema emite HTTP 409 Conflict y sugiere al Administrador reactivar la ficha histórica en lugar de duplicar el registro.
- **Excepciones:**
  - *5a. Datos incompletos o inválidos:* Se responde con HTTP 400 Bad Request indicando los campos infractores.
  - *6b. Placa duplicada:* Se cancela la transacción y se retorna HTTP 409 Conflict: "La placa ingresada ya se encuentra registrada para otra unidad".
  - *6c. VIN duplicado:* Se retorna HTTP 409 Conflict: "El número VIN ya se encuentra asociado a otro vehículo".
- **Postcondiciones:**
  - La unidad vehicular queda creada en estado `DISPONIBLE` y lista para emparejamiento con dispositivos IoT (RF027) o asignación de rutas (RF048)[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-01: Queda terminantemente prohibido dar de alta una unidad con kilometraje negativo o sin especificar su capacidad máxima de pasajeros.
  - RN-FLOT-02: La placa vehicular debe registrarse y almacenarse siempre en letras mayúsculas normalizadas.