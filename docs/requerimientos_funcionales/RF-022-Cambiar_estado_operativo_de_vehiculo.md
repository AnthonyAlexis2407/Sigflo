### RF022: Cambiar estado operativo del vehículo
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Sistema (Automático) / Coordinador de Operaciones / Jefe de Taller[cite: 1]
- **Actores Secundarios:** Base de Datos Transaccional
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá gobernar y registrar las transiciones en la máquina de estados operativa de cada unidad vehicular entre los estados válidos: 'DISPONIBLE', 'EN_RUTA', 'EN_TALLER' e 'INACTIVO', aplicando compuertas lógicas que impidan asignaciones incongruentes de buses en servicio[cite: 1].
- **Precondiciones:**
  1. La unidad vehicular existe en la base de datos[cite: 1].
  2. La transición solicitada debe cumplir la matriz de transiciones de estado permitidas.
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1].
  - `nuevo_estado`: Enumerador ('DISPONIBLE', 'EN_RUTA', 'EN_TALLER', 'INACTIVO')[cite: 1].
  - `motivo_cambio`: Cadena de texto explicativa.
  - `referencia_id`: UUID opcional de la entidad causante (ej. `id_viaje`, `id_orden_trabajo`)[cite: 1].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `estado_actualizado`: Objeto JSON con `id_unidad`, `estado_anterior`, `estado_nuevo` y marca de tiempo.
- **Flujo Principal:**
  1. Se produce un evento desencadenante:
     - El Coordinador despacha un viaje (Pasa a `EN_RUTA`)[cite: 1].
     - El viaje arriba a su destino final (Pasa a `DISPONIBLE`).
     - El Jefe de Taller apertura una Orden de Trabajo (Pasa a `EN_TALLER`)[cite: 1].
     - El Jefe de Taller liquida y cierra la Orden de Trabajo (Pasa a `DISPONIBLE`)[cite: 1].
  2. El componente solicitante emite una petición HTTP PATCH hacia `/api/v1/flota/unidades/{id_unidad}/estado`.
  3. El backend intercepta la solicitud y valida la transición según la matriz:
     - `DISPONIBLE` $\rightarrow$ `EN_RUTA`, `EN_TALLER`, `INACTIVO`
     - `EN_RUTA` $\rightarrow$ `DISPONIBLE`, `EN_TALLER` (auxilio en ruta)[cite: 1]
     - `EN_TALLER` $\rightarrow$ `DISPONIBLE`, `INACTIVO`[cite: 1]
     - `INACTIVO` $\rightarrow$ `DISPONIBLE`[cite: 1]
  4. Si la transición es legal, se actualiza el campo `estado = :nuevo_estado` en `UNIDAD_VEHICULAR`[cite: 1].
  5. Se inserta un asiento en la tabla `HISTORICO_ESTADO_VEHICULO` con fecha de inicio y cálculo de duración del estado anterior.
  6. Se notifica vía WebSocket al Dashboard en vivo para actualizar el color del vehículo[cite: 1].
  7. El servidor responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *1a. Transición automática por geocerca de terminal:* Cuando el sistema detecta que un bus en viaje ingresa a la geocerca del terminal de destino y permanece detenido más de 10 minutos, conmuta su estado de `EN_RUTA` a `DISPONIBLE` de forma automática[cite: 1].
- **Excepciones:**
  - *3a. Transición ilegal:* Si se intenta pasar directamente un vehículo de `EN_TALLER` a `EN_RUTA` sin pasar por `DISPONIBLE` ni cerrar la OT, el backend bloquea la acción con HTTP 409 Conflict: "Transición de estado no autorizada: La unidad debe ser liberada de taller antes de asignarse a una ruta"[cite: 1].
  - *3b. Despacho de unidad en taller:* Si Operaciones intenta despachar un viaje seleccionando un bus en estado `EN_TALLER`, el sistema deniega la asignación con HTTP 412 Precondition Failed[cite: 1].
- **Postcondiciones:**
  - El vehículo asume el nuevo estado operativo; las vistas de despacho y monitoreo reflejan el cambio en tiempo real[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-FLOT-09: Ninguna unidad en estado `EN_TALLER` podrá ser seleccionada para programación comercial de itinerarios[cite: 1].