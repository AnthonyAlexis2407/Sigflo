### RF110: Generar automáticamente solicitud de auxilio mecánico ante alerta crítica
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Motor de Reglas Operativas (Sistema Automático)[cite: 1, 3]
- **Actores Secundarios:** Coordinador de Operaciones, Servicio de Despacho a Taller[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al emitirse una predicción clasificada en severidad 'CRITICO' (RF100) o identificarse un RUL menor a 12 horas de operación, el sistema deberá generar de forma automática e inmediata un expediente digital de 'Solicitud de Atención Mecánica Prioritaria', vinculándolo a la unidad vehicular en carretera, adjuntando la explicación diagnóstica SHAP y activando el protocolo de búsqueda geoespacial de talleres de auxilio cercanos[cite: 1, 3].
- **Precondiciones:**
  1. El módulo de Machine Learning ha generado y persistido una predicción con `nivel_severidad = 'CRITICO'` (RF100, RF104)[cite: 1, 3].
  2. La unidad vehicular se encuentra en tránsito con un viaje activo en carretera[cite: 1, 3].
- **Datos de Entrada:**
  - `id_prediccion`: UUIDv4 de la predicción crítica que detonó la contingencia[cite: 1, 3].
  - `id_unidad`: UUIDv4 del bus afectado[cite: 1, 3].
  - `lat_actual`, `lon_actual`: Coordenadas WGS84 del bus en el instante del disparo de la alerta[cite: 1, 3].
  - `subsistema_afectado`: Cadena con el subsistema comprometido[cite: 1, 3].
  - `diagnostico_texto`: Texto explicativo SHAP generado en RF103[cite: 1, 3].
- **Datos de Salida:**
  - `id_solicitud`: UUIDv4 de la solicitud de auxilio mecánico creada[cite: 1, 3].
  - Registro creado en la tabla `SOLICITUD_AUXILIO_MECANICO` con estado 'EMITIDA_URGENTE'[cite: 1, 3].
  - Disparo de evento en tiempo real hacia RF115 (búsqueda de talleres cercanos) y hacia el Dashboard de Operaciones[cite: 1, 3].
- **Flujo Principal:**
  1. El motor de reglas intercepta la persistencia de la predicción crítica (RF104)[cite: 1, 3].
  2. Verifica que la unidad vehicular no cuente ya con otra solicitud de auxilio abierta en curso en los últimos 30 minutos para evitar duplicaciones por ráfagas telemétricas[cite: 1, 3].
  3. Inicia una transacción SQL e inserta la tupla en `SOLICITUD_AUXILIO_MECANICO`:
     - `id_solicitud`: UUIDv4 generado[cite: 1, 3].
     - `id_prediccion`: Clave foránea a la predicción causante[cite: 1, 3].
     - `id_unidad`: Clave foránea al vehículo[cite: 1, 3].
     - `fecha_hora_emision`: `NOW()`[cite: 1, 3].
     - `coordenada_alerta`: `ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)`[cite: 1, 3].
     - `subsistema`: `subsistema_afectado`[cite: 1, 3].
     - `diagnostico_preliminar`: `diagnostico_texto`[cite: 1, 3].
     - `estado`: 'EMITIDA_URGENTE'[cite: 1, 3].
     - `taller_asignado_id`: NULL (pendiente de asignación en RF117)[cite: 1, 3].
  4. Consolida la transacción (COMMIT).
  5. Publica en Redis el evento `auxilio_mecanico_requerido`[cite: 1, 3].
  6. El Dashboard del Coordinador de Operaciones despliega un aviso modal de alta prioridad con tono acústico continuo: "UNIDAD [PLACA] EN RIESGO MECÁNICO CRÍTICO: SE REQUIERE DERIVACIÓN INMEDIATA A TALLER"[cite: 1, 3].
  7. Invoca automáticamente al calculador de proximidad de talleres autorizados (RF115) para precargar los centros mecánicos más cercanos en el mapa del operador[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Solicitud emitida manualmente por el chofer:* Si el conductor detecta un ruido severo antes de que el modelo alcance el umbral numérico, puede pulsar "Solicitar Auxilio Técnico" en su app móvil, generando una solicitud manual con estado 'SOLICITADA_POR_CABINA'.
- **Excepciones:**
  - *2b. Solicitud previa abierta:* Si la unidad ya tiene una solicitud activa en estado 'EMITIDA_URGENTE' o 'DERIVADO_A_TALLER', el sistema omite la creación de un nuevo registro y actualiza las coordenadas de la solicitud vigente anexando la nueva predicción como evidencia de agravamiento[cite: 1, 3].
- **Postcondiciones:**
  - Formalización del expediente de rescate técnico de la unidad antes de la materialización de la falla catastrófica[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-01: Toda solicitud de auxilio mecánico urgente debe resolverse con una asignación de taller o descarte explícito por el Coordinador de turno en un plazo máximo de quince (15) minutos desde su generación automática[cite: 1].