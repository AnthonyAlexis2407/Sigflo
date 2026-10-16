### RF017: Inactivar unidad vehicular (baja lógica)
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Administrador del Sistema
- **Actores Secundarios:** Base de Datos Transaccional, Broker MQTT[cite: 1]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir conmutar el estado de un bus a 'INACTIVO' (baja lógica definitiva o prolongada por siniestro, venta o desguace), forzando de forma automática la desvinculación de cualquier hardware telemétrico asociado, la cancelación de viajes programados futuros y la prohibición de ser seleccionado en nuevas rutas[cite: 1].
- **Precondiciones:**
  1. El Administrador cuenta con permisos de baja de flota (`flota:eliminar`).
  2. La unidad debe encontrarse en estado 'DISPONIBLE' o 'EN_TALLER' (nunca en 'EN_RUTA').
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1].
  - `motivo_baja`: Cadena de texto obligatoria (mínimo 15 caracteres) especificando la justificación administrativa o legal.
  - `desvincular_iot`: Booleano confirmando la liberación del hardware telemétrico[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON con `id_unidad`, `estado` ('INACTIVO'), `dispositivo_liberado` (booleano) y marca temporal de baja.
- **Flujo Principal:**
  1. El Administrador ingresa a la ficha de la unidad y presiona "Dar de Baja Unidad".
  2. El sistema despliega un modal de confirmación con advertencia de impacto operativo.
  3. El Administrador introduce el motivo obligatorio y presiona "Confirmar Baja".
  4. El frontend despacha una solicitud HTTP POST hacia `/api/v1/flota/unidades/{id_unidad}/inactivar`.
  5. El backend comprueba que el vehículo no esté en estado `EN_RUTA`.
  6. Se inicia una transacción atómica:
     a) Actualiza en la tabla `UNIDAD_VEHICULAR` los campos `estado = 'INACTIVO'`, `motivo_inactivacion = motivo_baja` y `fecha_inactivacion = NOW()`[cite: 1].
     b) Si la unidad tenía un dispositivo IoT enlazado, invoca internamente el procedimiento de RF028, actualizando el dispositivo a estado 'NO_ASIGNADO' y desvinculando la clave foránea[cite: 1].
     c) Cancela asignaciones futuras de la unidad en itinerarios de viaje no despachados.
  7. Se registra el asiento de auditoría en la tabla `LOG_AUDITORIA`.
  8. Se confirma la transacción (COMMIT).
  9. El servidor retorna código HTTP 200 OK.
- **Flujos Alternativos:**
  - *1a. Reactivación de unidad inactiva:* Si un vehículo dado de baja es reincorporado por la empresa, el Administrador puede presionar "Reactivar Unidad", restaurando su estado a 'DISPONIBLE' previa justificación de auditoría.
- **Excepciones:**
  - *5a. Unidad actualmente en carretera:* Si el bus tiene `estado = 'EN_RUTA'`, el sistema rechaza la operación con código HTTP 412 Precondition Failed: "No se puede inactivar una unidad vehicular que se encuentra actualmente en tránsito interprovincial".
  - *5b. Órdenes de trabajo abiertas:* Si la unidad tiene una Orden de Trabajo en estado 'ABIERTA' o 'EN_PROCESO', se emite HTTP 409 Conflict: "Debe cerrar o cancelar las órdenes de trabajo pendientes en taller antes de inactivar el vehículo"[cite: 1].
- **Postcondiciones:**
  - La unidad vehicular queda excluida de los listados de asignación operativa.
  - El dispositivo IoT queda libre en el inventario para ser emparejado con otra unidad[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-05: Se prohíbe de manera absoluta el borrado físico (`DELETE`) de registros en la tabla de vehículos. La trazabilidad de telemetría y mantenimientos pasados debe perdurar indefinidamente[cite: 1].