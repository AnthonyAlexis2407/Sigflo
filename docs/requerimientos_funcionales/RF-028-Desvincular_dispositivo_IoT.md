### RF028: Desvincular dispositivo IoT de una unidad vehicular

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Técnico de Soporte
- **Actores Secundarios:** Base de Datos Transaccional, Servidor de Caché (Redis), Broker MQTT[cite: 1]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir romper la asociación operativa entre un hardware telemétrico y un vehículo (debido a fallas del circuito, calibración en laboratorio o traslado de equipo), liberando al vehículo para recibir otro módulo y revocando los privilegios de publicación activa del hardware sobre dicho bus en el broker MQTT[cite: 1].
- **Precondiciones:**
  1. El usuario posee sesión activa y permisos de gestión de hardware (`iot:desvincular`).
  2. El dispositivo IoT seleccionado se encuentra actualmente emparejado con una unidad[cite: 1].
- **Datos de Entrada:**
  - `id_dispositivo`: UUIDv4 del hardware IoT[cite: 1].
  - `motivo_desvinculacion`: Cadena de texto obligatoria (mínimo 15 caracteres) explicando la razón técnica (ej. "Sustitución por daño en transceptor CAN J1939 tras cortocircuito")[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `resultado`: Objeto JSON confirmando la desvinculación, `id_unidad` liberada, `id_dispositivo` en estado 'NO_ASIGNADO' y fecha de desmonte[cite: 1].
- **Flujo Principal:**
  1. El técnico accede a la ficha del dispositivo emparejado y pulsa el botón "Desvincular Hardware".
  2. El sistema despliega un modal requiriendo ingresar el motivo técnico de la desvinculación.
  3. El usuario completa el motivo y confirma la acción.
  4. El frontend emite una solicitud HTTP POST hacia `/api/v1/iot/desvincular`.
  5. El backend inicia una transacción de base de datos:
     a) Localiza el registro en `DISPOSITIVO_IOT` y captura el `id_unidad` asociado[cite: 1].
     b) Actualiza la tabla `HISTORICO_IOT_ASIGNACION` cerrando el periodo de instalación con `fecha_desmonte = NOW()` y guardando el motivo de retiro.
     c) Modifica `DISPOSITIVO_IOT` fijando `id_unidad = NULL`, `estado = 'NO_ASIGNADO'` y `estado_conexion = 'DESCONECTADO'`[cite: 1].
  6. Remueve la llave de enrutamiento en la caché de Redis (`DEL dispositivo:{device_id}`).
  7. Desconecta forzosamente al cliente MQTT si se encontraba conectado activamente mediante comando de control al broker.
  8. Registra el evento en la auditoría inmutable.
  9. Se consolida la transacción (COMMIT).
  10. El servidor responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *1a. Desvinculación automática por baja de vehículo:* Si una unidad es inactivada mediante RF017, este flujo se ejecuta automáticamente en cascada lógica dentro de la misma transacción.
- **Excepciones:**
  - *5a. Dispositivo no emparejado:* Si el dispositivo ya se encuentra desvinculado, se retorna HTTP 412 Precondition Failed: "El dispositivo seleccionado no se encuentra asociado a ninguna unidad vehicular".
- **Postcondiciones:**
  - La unidad vehicular queda disponible para recibir un nuevo módulo telemétrico de reemplazo.
  - El dispositivo IoT queda en estado libre y sus paquetes no serán enrutados a ninguna unidad hasta nuevo emparejamiento.
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-03: No se permite desvincular un dispositivo IoT si el vehículo se encuentra con un servicio activo en estado `EN_RUTA` salvo autorización explícita de emergencia del Administrador general[cite: 1].