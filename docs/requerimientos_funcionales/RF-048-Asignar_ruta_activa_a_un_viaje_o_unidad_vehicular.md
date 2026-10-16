### RF048: Asignar ruta activa a un viaje o unidad vehicular
- **Módulo:** M04 — Rutas, Geocercas y Paradas Autorizadas
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Base de Datos Transaccional, Motor de Reglas Espaciales
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Coordinador de Operaciones asignar formalmente un corredor interprovincial activo a una unidad vehicular y a su tripulación para un itinerario programado de despacho, cargando en memoria operativa las reglas espaciales, paradas autorizadas y geometrías de geocerca específicas que gobernarán la fiscalización automática del vehículo durante todo el viaje[cite: 1].
- **Precondiciones:**
  1. La unidad vehicular se encuentra en estado 'DISPONIBLE' con dispositivo IoT operativo y conductores asignados (RF023)[cite: 1].
  2. La ruta interprovincial seleccionada se encuentra en estado 'ACTIVA' y cuenta con trazado lineal y paradas mínimas configuradas (RF036, RF041).
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del bus vehicular[cite: 1].
  - `id_ruta`: UUIDv4 del corredor interprovincial[cite: 1].
  - `id_asignacion_tripulacion`: UUIDv4 de la asignación de conductores (RF023).
  - `fecha_hora_salida_programada`: Timestamp ISO 8601.
  - `servicio_modalidad`: Enumerador ('REGULAR_DIRECTO', 'ECONOMICO_CON_ESCALAS', 'PREMIUM_EJECUTIVO').
- **Datos de Salida:**
  - `codigo_http`: Entero 201 Created.
  - `viaje_despachado`: Objeto JSON con `id_viaje` (UUIDv4), código de viaje correlativo, unidad, ruta, tripulación y estado ('PROGRAMADO').
- **Flujo Principal:**
  1. El Coordinador de Operaciones abre el panel de "Despacho de Servicios Interprovinciales".
  2. Selecciona la unidad vehicular, la ruta de destino y verifica la tripulación habilitada.
  3. Ingresa la fecha y hora de partida y pulsa el botón "Crear y Despachar Viaje".
  4. El frontend despacha una solicitud HTTP POST hacia `/api/v1/operaciones/viajes`.
  5. El backend valida:
     a) Que la unidad no tenga otro viaje en estado 'PROGRAMADO' o 'EN_RUTA' en conflicto temporal.
     b) Que la ruta tenga trazado vectorial (`geometria_trazado IS NOT NULL`).
  6. Inserta el registro en la tabla `VIAJE_OPERATIVO` asociando `id_unidad`, `id_ruta` y tripulación.
  7. Al llegar la hora de salida y reportar el bus velocidad > 10 km/h abandonando el terminal de origen:
     a) Conmuta el estado de la unidad a `EN_RUTA` (RF022)[cite: 1].
     b) Asocia en la caché de Redis la llave `viaje_activo:{id_unidad} -> {id_viaje, id_ruta}`.
     c) Precarga en memoria rápida los identificadores de paradas autorizadas correspondientes para la evaluación espacial en tiempo real.
  8. Responde con código HTTP 201 Created.
- **Flujos Alternativos:**
  - *7a. Despacho manual inmediato:* El operador puede pulsar "Forzar Inicio de Viaje" para activar la fiscalización antes de la salida física del terminal.
- **Excepciones:**
  - *5a. Ruta sin trazado geográfico:* El sistema bloquea el despacho con HTTP 412 Precondition Failed: "No se puede despachar un viaje en una ruta que carece de trazado cartográfico en el sistema".
  - *5b. Unidad vehicular en taller:* Si el bus presenta una Orden de Trabajo abierta o estado `EN_TALLER`, el despacho es denegado de forma terminante (RN-FLOT-09)[cite: 1].
- **Postcondiciones:**
  - El sistema enlaza la telemetría continua del bus con las reglas de fiscalización de la ruta seleccionada, activando la vigilancia de velocidad, desvíos y paradas no planificadas (RF070 a RF077)[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-OPER-02: Ningún vehículo podrá ser despachado en servicio interprovincial regular si su dispositivo IoT reporta estado 'OFFLINE' o desconexión telemétrica persistente en los últimos 30 minutos previos a la partida[cite: 1].