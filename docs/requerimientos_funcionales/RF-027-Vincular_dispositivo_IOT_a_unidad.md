### RF027: Vincular dispositivo IoT a una unidad vehicular activa

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Técnico de Soporte
- **Actores Secundarios:** Base de Datos Transaccional, Broker MQTT, Servicio de Caché[cite: 1]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá formalizar la asociación lógica y física de un dispositivo IoT en estado disponible con una unidad vehicular activa determinada, vinculando la clave foránea en base de datos, inicializando la configuración del broker MQTT para mapear las tramas entrantes hacia dicho bus y registrando la fecha de instalación[cite: 1].
- **Precondiciones:**
  1. El usuario cuenta con sesión válida y permiso `iot:vincular`.
  2. El dispositivo IoT se encuentra en estado 'NO_ASIGNADO'[cite: 1].
  3. La unidad vehicular existe, está en estado 'DISPONIBLE' o 'EN_TALLER' y no tiene ningún otro dispositivo IoT en estado activo (RN-001)[cite: 1].
- **Datos de Entrada:**
  - `id_dispositivo`: UUIDv4 del hardware IoT[cite: 1].
  - `id_unidad`: UUIDv4 del bus vehicular[cite: 1].
  - `ubicacion_instalacion`: Texto descriptivo del montaje físico (ej. "Compartimiento bajo tablero del conductor, acople directo a puerto J1939")[cite: 1].
  - `fecha_instalacion`: Timestamp de la maniobra de montaje en taller[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `vinculacion`: Objeto JSON con confirmación del enlace, `id_unidad`, `id_dispositivo`, tópicos MQTT activados y marca temporal[cite: 1].
- **Flujo Principal:**
  1. El técnico ingresa a la ficha del bus o del dispositivo y selecciona la opción "Emparejar Dispositivo IoT"[cite: 1].
  2. El sistema muestra la lista desplegable de dispositivos disponibles (`estado = 'NO_ASIGNADO'`).
  3. El usuario elige el dispositivo, documenta la ubicación física del montaje y confirma la operación.
  4. El frontend emite una solicitud HTTP POST hacia `/api/v1/iot/vincular`.
  5. El backend inicia una transacción de base de datos verificando:
     a) Que la unidad no tenga otro hardware vinculado (RN-001)[cite: 1].
     b) Que el dispositivo no esté asignado a otra unidad.
  6. Actualiza el registro en `DISPOSITIVO_IOT` fijando `id_unidad = :id_unidad` y `estado = 'EMPAREJADO'`[cite: 1].
  7. Inserta una fila en la tabla histórica `HISTORICO_IOT_ASIGNACION` registrando la fecha de instalación, el técnico responsable y la ubicación.
  8. Actualiza la caché en memoria (Redis) con el par clave-valor `dispositivo:{device_id} -> {id_unidad}` para enrutamiento ultrarrápido durante la ingesta masiva telemétrica.
  9. Registra el evento en la auditoría del sistema.
  10. Se confirma la transacción (COMMIT).
  11. El backend responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *5a. Unidad previamente asociada con dispositivo dado de baja:* Si el bus tenía un dispositivo anterior que fue dado de baja o desacoplado previamente, el sistema permite la vinculación del nuevo hardware sin conflictos.
- **Excepciones:**
  - *5b. Conflicto de unidad ocupada (Violación RN-001):* Si la unidad ya cuenta con un dispositivo IoT activo, se cancela la transacción y se retorna HTTP 409 Conflict: "La unidad vehicular seleccionada ya cuenta con un dispositivo IoT activo. Desvincúlelo antes de proceder"[cite: 1].
  - *5c. Dispositivo ya asignado:* Si el dispositivo fue tomado en concurrencia por otro técnico, se responde HTTP 409 Conflict: "El dispositivo IoT seleccionado ya se encuentra emparejado con otra unidad".
- **Postcondiciones:**
  - Las tramas telemétricas transmitidas por el dispositivo físico serán procesadas, interpretadas y atribuidas exclusivamente al vehículo enlazado[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-001: La relación operativa entre unidad vehicular activa y dispositivo IoT es estrictamente uno a uno (1:1). Ningún vehículo puede tener dos dispositivos reportando simultáneamente y ningún dispositivo puede pertenecer a más de un bus a la vez[cite: 1].