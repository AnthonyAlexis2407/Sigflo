### RF117: Asignar taller de auxilio a la solicitud de atención mecánica
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Base de Datos Transaccional, Servicio de Notificaciones en Tiempo Real[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Coordinador de Operaciones seleccionar y confirmar en la consola de control el taller o centro de mantenimiento de destino para la unidad en riesgo, cambiando el estado de la solicitud a 'DERIVADO_A_TALLER', registrando el operador responsable, despachando la notificación de desvío a cabina (RF118) y aperturando automáticamente la Orden de Trabajo técnica correspondiente (RF119)[cite: 1, 3].
- **Precondiciones:**
  1. El Coordinador cuenta con sesión activa y permiso `operaciones:asignar_taller`[cite: 1, 3].
  2. Existe una solicitud de auxilio mecánico en estado 'EMITIDA_URGENTE' (RF110)[cite: 1, 3].
  3. El taller a asignar se encuentra en estado 'ACTIVO'[cite: 1, 3].
- **Datos de Entrada:**
  - `id_solicitud`: UUIDv4 del evento de auxilio[cite: 1, 3].
  - `id_taller`: UUIDv4 del centro mecánico seleccionado[cite: 1, 3].
  - `instrucciones_conductor`: Cadena de texto con indicaciones operativas específicas de cabina (ej. "Conduzca a velocidad moderada, desvíese a la derecha en el km 92 e ingrese al taller junto a la estación de servicio")[cite: 1, 3].
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `solicitud_actualizada`: Objeto JSON con `id_solicitud`, `estado` ('DERIVADO_A_TALLER'), datos del taller asignado, marca temporal de derivación y enlace a la Orden de Trabajo generada[cite: 1, 3].
- **Flujo Principal:**
  1. El Coordinador revisa la lista de talleres compatibles (RF116) y presiona "Asignar y Derivar Unidad" junto al taller elegido[cite: 1, 3].
  2. El sistema despliega un diálogo de confirmación mostrando el nombre del taller, teléfono del mecánico de turno y un campo de texto con instrucciones operativas para el conductor[cite: 1, 3].
  3. El operador revisa las instrucciones y confirma la asignación[cite: 1, 3].
  4. El frontend envía una solicitud HTTP POST hacia `/api/v1/operaciones/solicitudes/{id_solicitud}/asignar-taller`[cite: 1, 3].
  5. El backend inicia una transacción atómica en PostgreSQL:
     a) Actualiza en la tabla `SOLICITUD_AUXILIO_MECANICO`:
        `taller_asignado_id = :id_taller`,
        `estado = 'DERIVADO_A_TALLER'`,
        `operador_responsable_id = :auth_user_id`,
        `instrucciones_desvio = :instrucciones_conductor`,
        `fecha_derivacion = NOW()`[cite: 1, 3].
     b) Invoca de forma síncrona a RF119 para crear la Orden de Trabajo técnica vinculada[cite: 1, 3].
     c) Despacha la orden de desvío hacia la app móvil del conductor (RF118)[cite: 1, 3].
     d) Encola el envío de un mensaje SMS o WhatsApp institucional con el código de OT al teléfono de guardia del taller receptor para que preparen la fosa y herramientas[cite: 1].
  6. Registra el asiento de auditoría en la tabla `LOG_OPERACIONES`.
  7. Se consolida la transacción (COMMIT).
  8. El backend responde con HTTP 200 OK y el Dashboard de Operaciones actualiza el estado de la alerta a "En tránsito hacia taller"[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Reasignación de taller:* Si el conductor reporta que la carretera hacia el taller asignado está bloqueada, el Coordinador puede pulsar "Reasignar Taller", seleccionando un local alternativo y emitiendo una contraorden con las nuevas coordenadas a cabina.
- **Excepciones:**
  - *5a. Solicitud ya atendida o cancelada:* Si la solicitud fue modificada en concurrencia por otro supervisor, se retorna HTTP 409 Conflict impidiendo la doble asignación.
- **Postcondiciones:**
  - Se formaliza el desvío preventivo de la unidad, enlazando operativamente al Centro de Control, la tripulación en carretera y el equipo técnico de taller[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-07: Toda derivación a taller genera de forma mandatoria una Orden de Trabajo técnica con código correlativo único que gobernará el ciclo de mantenimiento y su posterior auditoría[cite: 1, 3].