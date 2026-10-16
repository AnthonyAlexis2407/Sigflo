### RF014: Editar especificaciones técnicas de una unidad vehicular
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir la actualización de los atributos técnicos y configuraciones operativas de una unidad vehicular registrada, bloqueando la alteración directa de identificadores críticos (VIN y UUID) para salvaguardar la integridad de las series temporales telemétricas históricas[cite: 1].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `flota:editar`.
  2. La unidad vehicular existe en la base de datos[cite: 1].
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo (en la ruta URL)[cite: 1].
  - Campos modificables:
    - `capacidad_pasajeros`: Entero positivo.
    - `capacidad_tanque_gal`: Decimal positivo.
    - `observaciones_mecanicas`: Texto libre de hasta 500 caracteres.
    - `estado_carroceria`: Texto descriptivo de modificaciones estructurales.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `unidad_actualizada`: Objeto JSON con los atributos actualizados y marca temporal `fecha_modificacion`.
- **Flujo Principal:**
  1. El Administrador visualiza la ficha técnica del vehículo y selecciona "Editar Especificaciones".
  2. Modifica los campos habilitados en el formulario y pulsa "Guardar Cambios".
  3. El frontend despacha una solicitud HTTP PUT o PATCH hacia `/api/v1/flota/unidades/{id_unidad}`.
  4. El backend verifica la existencia del vehículo en la tabla `UNIDAD_VEHICULAR`[cite: 1].
  5. Se valida que la carga útil no contenga intentos de alteración de `id_unidad`, `vin` o `placa`.
  6. Se ejecuta la sentencia SQL de actualización registrando la nueva fecha de modificación.
  7. Se asienta un registro de auditoría comparativo (valores antes vs. valores después).
  8. El servidor responde con HTTP 200 OK y la entidad actualizada.
- **Flujos Alternativos:**
  - *2a. Actualización de placa por trámite legal ante el MTC:* Si por disposición judicial o reposición de matrícula se requiere cambiar la placa, el Administrador debe invocar un submódulo especial que exige confirmación por doble factor y documento probatorio escaneado, auditando el cambio histórico.
- **Excepciones:**
  - *4a. Unidad no encontrada:* Si el `id_unidad` no figura en la base de datos, se responde HTTP 404 Not Found.
  - *5a. Intento de alteración de campos inmutables:* Si se envían llaves restringidas (ej. mutar el VIN), el backend responde con HTTP 400 Bad Request: "El número VIN es inmutable tras el registro inicial de la unidad".
- **Postcondiciones:**
  - Los parámetros técnicos quedan actualizados en el catálogo de activos de la flota.
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-03: El identificador VIN de fábrica no podrá ser alterado bajo ningún escenario estándar; su persistencia permanece invariable durante todo el ciclo de vida de la unidad en el software.