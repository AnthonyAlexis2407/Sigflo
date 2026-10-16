### RF118: Notificar al conductor la ruta y ubicación del centro mecánico asignado
- **Módulo:** M10 — Auxilio Mecánico y Órdenes de Trabajo
- **Actor Principal:** Sistema (Servicio de Notificaciones Backend)[cite: 1, 3]
- **Actores Secundarios:** Conductor de la Unidad Vehicular (App Móvil)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Tras la asignación del taller en el sistema (RF117), el backend deberá transmitir de forma inmediata e ininterrumpida una notificación push de alta prioridad hacia el dispositivo móvil del conductor asignado al bus, conteniendo las coordenadas geográficas del centro de asistencia, el nombre del local, el teléfono de contacto del mecánico y la instrucción de navegación guiada en mapa (RF094)[cite: 1, 3].
- **Precondiciones:**
  1. El Coordinador ha confirmado la asignación del taller en RF117[cite: 1, 3].
  2. El conductor mantiene sesión iniciada en la aplicación móvil de cabina[cite: 1, 3].
- **Datos de Entrada:**
  - `id_solicitud`: UUIDv4 del auxilio[cite: 1, 3].
  - `id_unidad`: UUIDv4 del bus vehicular[cite: 1, 3].
  - Datos del taller: Nombre, dirección, coordenadas `(lat, lon)`, teléfono de guardia[cite: 1, 3].
  - `instrucciones_desvio`: Texto con indicaciones de operaciones[cite: 1, 3].
- **Datos de Salida:**
  - Paquete de notificación emitido por el broker WebSocket interno o Firebase Cloud Messaging (FCM) hacia el canal privado del conductor[cite: 1, 3].
  - Acuse de recibo de entrega en cabina registrado en base de datos (`fecha_notificacion_conductor = NOW()`)[cite: 1, 3].
- **Flujo Principal:**
  1. El backend recupera el identificador del usuario conductor que se encuentra operando la unidad en tránsito[cite: 1, 3].
  2. Localiza en Redis el canal de socket activo de su dispositivo móvil o su token de registro push FCM[cite: 1, 3].
  3. Construye la carga útil estructurada de la orden de desvío:
     `{"evento": "ORDEN_DESVIO_TALLER", "id_solicitud": "...", "taller_nombre": "Taller San Mateo", "lat": -11.75, "lon": -76.30, "telefono": "964123456", "instruccion": "Reduzca marcha y desvíese a km 92"}`[cite: 1, 3].
  4. Despacha el mensaje por el canal de WebSocket en tiempo real[cite: 1, 3].
  5. De forma paralela y redundante, despacha la notificación push mediante FCM con prioridad alta para garantizar la recepción en caso de que la conexión de socket esté dormida[cite: 1, 3].
  6. La aplicación móvil del conductor recibe el paquete, hace sonar la alarma acústica en cabina y despliega la tarjeta de instrucción técnica con mapa y botón de llamada (RF094)[cite: 1, 3].
  7. La app móvil retorna automáticamente al backend un acuse de recibo HTTP confirmando que la orden ya está visible en pantalla ante el chofer[cite: 1, 3].
  8. El backend asienta la confirmación en la tabla `SOLICITUD_AUXILIO_MECANICO`[cite: 1, 3].
- **Flujos Alternativos:**
  - *6a. Fallo de red celular en el smartphone:* Si el teléfono móvil no confirma recepción en 60 segundos por falta de datos, el backend alerta al Coordinador de Operaciones en su pantalla: "Conductor no ha recibido la notificación en app móvil. Tome contacto telefónico o radial inmediato de respaldo"[cite: 1, 3].
- **Excepciones:**
  - *1a. Vehículo sin conductor registrado en turno:* Si por error administrativo no hay chofer formalmente vinculado, el sistema envía la notificación al copiloto de relevo y alerta al Administrador[cite: 1, 3].
- **Postcondiciones:**
  - Transmisión efectiva y confirmada de la instrucción técnica de emergencia hacia el personal al volante en carretera[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-TALL-08: El acuse de recibo de la notificación por parte del conductor debe registrarse con marca de tiempo precisa para auditoría de responsabilidades operativas en caso de que el vehículo continúe la marcha e ignore la instrucción de parada técnica[cite: 1, 3].