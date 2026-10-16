### RF087: Recibir notificación push de parada no planificada detectada
- **Módulo:** M08 — Aplicación Móvil del Conductor
- **Actor Principal:** Conductor de la Unidad Vehicular[cite: 1, 3]
- **Actores Secundarios:** Servicio de Mensajería Push (Firebase Cloud Messaging - FCM / WebSocket Interno)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al confirmarse en el backend la declaración de una Parada No Planificada sobre el vehículo (RF073), la aplicación móvil deberá recibir una notificación push de alta prioridad y máxima severidad sonora/háptica que interrumpa el cuadro de instrumentos ordinario, active la vibración de cabina y obligue a la apertura inmediata de la pantalla modal de justificación (RF088)[cite: 1, 3].
- **Precondiciones:**
  1. El vehículo del conductor ha permanecido detenido más de 180 segundos fuera de una parada legal (RF073)[cite: 1, 3].
  2. La app móvil se encuentra abierta en primer plano o ejecutándose en segundo plano con servicio de servicio persistente (*Foreground Service*).
- **Datos de Entrada:**
  - Carga útil de la notificación push:
    `{"tipo": "ALERTA_PARADA_NO_PLANIFICADA", "id_evento_parada": "UUID", "placa": "T6C-964", "tiempo_detenido_min": 3, "hora_inicio": "16:45:00"}`[cite: 1, 3].
- **Datos de Salida:**
  - Tono acústico de advertencia emitido por el altavoz del teléfono (sonido de frecuencia media intermitente)[cite: 1, 3].
  - Patrón de vibración prolongado (500 ms encendido / 500 ms apagado).
  - Apertura forzada de la vista de justificación de parada (RF088)[cite: 1, 3].
- **Flujo Principal:**
  1. El receptor de mensajes push o el socket de la aplicación móvil intercepta el evento `ALERTA_PARADA_NO_PLANIFICADA` despachado por el backend[cite: 1, 3].
  2. La aplicación verifica que el `id_evento_parada` corresponda a la unidad que el conductor tiene asignada en ese momento[cite: 1, 3].
  3. Despierta la pantalla del dispositivo móvil si se encontraba atenuada.
  4. Reproduce el tono de notificación de alerta operativa por el canal de alarmas del sistema operativo (ignorando el modo silencio ordinario)[cite: 1, 3].
  5. Activa el motor de vibración del terminal móvil.
  6. Levanta sobre cualquier otra pantalla la actividad modal bloqueante de justificación obligatoria (RF088)[cite: 1, 3].
  7. Envía de inmediato un acuse de recibo de notificación (*Delivery ACK*) al backend para que el Coordinador sepa que la cabina fue alertada del incidente[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Detección autónoma local por falta de red (Modo Offline):* Si no hay señal celular y no se puede recibir la notificación push del servidor, la propia lógica de la app móvil (conectada por Bluetooth al módulo IoT o mediante el GPS del teléfono) evalúa la condición de velocidad cero por más de 180 segundos fuera de terminales y levanta la pantalla de parada no planificada de manera autónoma en el móvil[cite: 1, 3].
- **Excepciones:**
  - *2a. Evento perteneciente a otra unidad:* Si por error de enrutamiento se recibe un evento con placa distinta a la operada por el chofer, la app descarta el mensaje en silencio.
- **Postcondiciones:**
  - El conductor queda formalmente enterado de que la empresa ha detectado la detención del vehículo en carretera y requiere su descargo operativo de inmediato[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-APP-07: La notificación de parada no planificada debe emitirse con prioridad de canal `IMPORTANCE_HIGH` o `CRITICAL` en el sistema operativo móvil para garantizar su entrega inmediata sin demoras de ahorro de batería.