### RF080: Validar o rechazar justificación de parada presentada por el conductor
- **Módulo:** M07 — Fiscalización de Paradas y Desvíos
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Base de Datos Transaccional, Servicio de Notificaciones Push[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Coordinador de Operaciones examinar la justificación, comentarios y evidencia fotográfica remitida por el conductor desde la app móvil ante una detención irregular, dictaminando formalmente si la parada queda 'JUSTIFICADA' (por fuerza mayor, auxilio mecánico o tráfico acreditado) o si se declara como 'INFRACCION_CONFIRMADA' (parada informal para ascenso de pasajeros no autorizados o abandono indebido de puesto), cerrando el expediente operativo[cite: 1, 3].
- **Precondiciones:**
  1. El Coordinador cuenta con sesión activa y permiso `operaciones:validar_parada`[cite: 1, 3].
  2. Existe un expediente de parada en estado `PENDIENTE_REVISION` (RF079)[cite: 1, 3].
- **Datos de Entrada:**
  - `id_evento_parada`: UUIDv4 del evento de detención[cite: 1, 3].
  - `dictamen`: Enumerador ('JUSTIFICADA', 'INFRACCION_CONFIRMADA')[cite: 1, 3].
  - `observaciones_supervisor`: Cadena de texto obligatoria (mínimo 10 caracteres) justificando la decisión administrativa.
  - `aplica_sancion`: Booleano (en caso de infracción confirmada).
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `expediente_cerrado`: Objeto JSON con `id_evento_parada`, `estado_validacion`, fecha de resolución y nombre del supervisor actuante.
- **Flujo Principal:**
  1. El Coordinador selecciona una parada de la bandeja de trabajo (RF079) y presiona "Revisar Justificación"[cite: 1, 3].
  2. El sistema despliega el expediente completo:
     - Datos del bus, conductor, hora y duración total de la detención[cite: 1, 3].
     - Motivo declarado por el conductor desde la app móvil (ej. "Pinchazo de neumático posterior")[cite: 1, 3].
     - Comentario descriptivo del chofer[cite: 1, 3].
     - Fotografía adjunta de respaldo capturada en carretera (RF091)[cite: 1, 3].
     - Mapa con el punto geográfico exacto de la inmovilidad[cite: 1, 3].
  3. El Coordinador evalúa la veracidad de la evidencia:
     - Si la justificación es legítima: selecciona "Aprobar y Justificar Parada"[cite: 1, 3].
     - Si no hay evidencia, la foto no corresponde o es paradero informal: selecciona "Confirmar Infracción Operativa"[cite: 1, 3].
  4. Ingresa las observaciones del supervisor y pulsa "Emitir Dictamen".
  5. El frontend envía una solicitud HTTP POST hacia `/api/v1/operaciones/paradas/{id_evento_parada}/validar`.
  6. El backend inicia una transacción atómica:
     a) Actualiza en la tabla `EVENTO_PARADA`:
        `estado_validacion = :dictamen`,
        `observaciones_supervisor = :observaciones_supervisor`,
        `supervisor_id = :auth_user_id`,
        `fecha_validacion = NOW()`[cite: 1, 3].
     b) Si se confirma la infracción, encola una notificación a la gerencia de operaciones y asienta el registro en el legajo del conductor para evaluación disciplinaria.
     c) Envía una notificación push a la app del conductor informando: "Su justificación de parada para el evento de las [Hora] ha sido [Aprobada/Rechazada]".
  7. Registra el evento en la bitácora de auditoría inmutable.
  8. Se confirma la transacción (COMMIT).
  9. El backend responde con HTTP 200 OK y el evento desaparece de la bandeja de pendientes.
- **Flujos Alternativos:**
  - *3a. Falta de respuesta del conductor tras 30 minutos de marcha:* Si el chofer nunca envió la justificación, el Coordinador puede cerrar el expediente de oficio seleccionando "Infracción por Falta de Descargo en Cabina".
- **Excepciones:**
  - *5a. Expediente previamente cerrado:* Si otro operador en concurrencia ya emitió dictamen sobre la parada, el sistema rechaza la operación con HTTP 409 Conflict: "El expediente de detención ya ha sido resuelto por otro supervisor".
- **Postcondiciones:**
  - El evento queda debidamente tipificado y cerrado, computándose en los indicadores de cumplimiento de ruta y calidad del servicio[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-FISC-09: Ningún expediente de parada no planificada podrá cerrarse como 'JUSTIFICADA' si el motivo alegado es falla mecánica sin que exista una Orden de Trabajo o revisión técnica en taller registrada en el sistema que respalde el desperfecto[cite: 1, 3].