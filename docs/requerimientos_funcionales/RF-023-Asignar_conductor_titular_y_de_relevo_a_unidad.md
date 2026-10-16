### RF023: Asignar conductor titular y de relevo a una unidad vehicular
- **Módulo:** M02 — Gestión de Flota Vehicular
- **Actor Principal:** Coordinador de Operaciones
- **Actores Secundarios:** Base de Datos Transaccional, Servicio de Notificaciones Push
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá permitir al Coordinador de Operaciones vincular uno o dos conductores habilitados (un conductor titular y opcionalmente un copiloto/relevo para rutas de largo recorrido que superen las horas de conducción permitidas por el MTC) a una unidad vehicular específica para un servicio programado, autorizando a dichos conductores a interactuar con la app móvil de la unidad[cite: 1].
- **Precondiciones:**
  1. El Coordinador de Operaciones cuenta con sesión activa y permiso `operaciones:asignar_conductor`.
  2. La unidad vehicular se encuentra en estado 'DISPONIBLE'[cite: 1].
  3. Los conductores seleccionados se encuentran en estado 'ACTIVO' y con licencia de conducir categoría A-IIIa o A-IIIc vigente.
- **Datos de Entrada:**
  - `id_unidad`: UUIDv4 del vehículo[cite: 1].
  - `id_conductor_titular`: UUIDv4 del conductor principal[cite: 1].
  - `id_conductor_relevo`: UUIDv4 del conductor secundario (opcional / obligatorio si la ruta dura > 5 horas)[cite: 1].
  - `id_ruta`: UUIDv4 del corredor interprovincial asignado[cite: 1].
  - `fecha_salida_programada`: Timestamp ISO 8601.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `asignacion`: Objeto JSON con el `id_asignacion`, unidad, conductores vinculados, estado ('CONFIRMADA') y credenciales temporales de servicio.
- **Flujo Principal:**
  1. El Coordinador accede a la sección de "Programación de Despachos" y selecciona una unidad disponible[cite: 1].
  2. Elige de las listas desplegables al Conductor Titular y, de ser requerido, al Conductor de Relevo[cite: 1].
  3. El sistema valida en tiempo real la vigencia de la licencia de conducir y el descanso mínimo previo del personal (mínimo 8 horas de reposo desde su último servicio concluido).
  4. El Coordinador confirma la asignación y pulsa "Vincular Tripulación".
  5. El cliente despacha una solicitud HTTP POST hacia `/api/v1/flota/asignaciones`.
  6. El backend valida que ninguno de los dos conductores se encuentre actualmente asignado a otra unidad en estado `EN_RUTA`[cite: 1].
  7. Inserta la tupla en la tabla `ASIGNACION_CONDUCTOR_VEHICULO` y asocia el ID del conductor titular en el registro activo de la unidad.
  8. Dispara un evento push al teléfono móvil de los conductores notificando: "Se le ha asignado la unidad [Placa] para la ruta [Nombre Ruta] a las [Hora]".
  9. El backend responde con HTTP 200 OK.
- **Flujos Alternativos:**
  - *2a. Relevo obligatorio por normativa:* Si la duración estimada de la ruta configurada en RF035 es superior a 5 horas diurnas o 4 horas nocturnas, el sistema bloquea el botón de envío y exige obligatoriamente la selección de un Conductor de Relevo conforme al Reglamento Nacional de Administración de Transporte (RNAT).
- **Excepciones:**
  - *3a. Licencia vencida:* Si la licencia del conductor está caducada, el sistema aborta la asignación y responde con HTTP 412 Precondition Failed: "El conductor seleccionado cuenta con la licencia de conducir vencida ante el MTC".
  - *6a. Conductor con conflicto de horario:* Si el conductor figura en otra unidad en tránsito, se emite HTTP 409 Conflict: "El conductor seleccionado se encuentra actualmente al volante de otra unidad vehicular".
- **Postcondiciones:**
  - El conductor queda autorizado para iniciar sesión y operar la app móvil vinculada a ese bus en particular (RF082).
- **Reglas de Negocio y Validaciones:**
  - RN-OPER-01: El conductor asignado no podrá tener un intervalo de descanso menor a 8 horas continuas entre el término de un servicio interprovincial y el inicio del siguiente.