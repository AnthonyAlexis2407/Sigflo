### RF034: Consultar bitácora de conexiones y desconexiones del hardware
- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Ingeniero de Soporte
- **Actores Secundarios:** Base de Datos Transaccional / Broker MQTT (Eventos LWT)[cite: 1]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá registrar y permitir auditar el historial pormenorizado de eventos de conexión, desconexión normal y caídas de enlace imprevistas (mensajes de última voluntad o *Last Will and Testament* - LWT) reportadas por los dispositivos IoT de la flota, facilitando el diagnóstico técnico de la cobertura de la red móvil sobre los distintos tramos carreteros[cite: 1].
- **Precondiciones:**
  1. El usuario tiene sesión iniciada con permiso de consulta de auditoría técnica.
  2. El broker MQTT está configurado para publicar eventos de ciclo de vida de clientes (`$SYS/brokers/+/clients/+`) hacia el backend[cite: 1].
- **Datos de Entrada:**
  - `id_dispositivo`: UUIDv4 del hardware (en URL o parámetro)[cite: 1].
  - Parámetros opcionales: `tipo_evento` ('CONECTADO', 'DESCONECTADO_LWT', 'DESCONECTADO_LIMPIO'), `fecha_inicio`, `fecha_fin`.
  - Paginación: `page` y `limit`.
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `bitacora`: Arreglo de eventos estructurados con:
    - `id_evento`: UUIDv4.
    - `timestamp`: Timestamp ISO 8601 del evento.
    - `tipo_evento`: String ('CONECTADO', 'DESCONEXION_INESPERADA_LWT', 'DESCONEXION_NORMAL')[cite: 1].
    - `direccion_ip`: Dirección IP pública del módem celular.
    - `codigo_motivo`: Entero / String reportado por el broker (ej. "Keep-alive timeout", "TCP connection lost")[cite: 1].
    - `latitud_aprox`, `longitud_aprox`: Últimas coordenadas conocidas registradas por el vehículo al momento del corte de enlace[cite: 1].
  - `pagination`: Metadatos de la consulta.
- **Flujo Principal:**
  1. El técnico ingresa a la vista de diagnóstico de un dispositivo IoT y selecciona la pestaña "Registro de Conectividad"[cite: 1].
  2. El frontend ejecuta una petición HTTP GET a `/api/v1/iot/dispositivos/{id_dispositivo}/bitacora-conexion`.
  3. El backend valida los parámetros de fecha y consulta la tabla `BITACORA_CONEXION_IOT` indexada por `(id_dispositivo, timestamp DESC)`[cite: 1].
  4. Ordena los eventos cronológicamente descendentes y aplica paginación.
  5. Retorna la colección en formato JSON con código HTTP 200 OK.
  6. La interfaz presenta una tabla o gráfica de dispersión de caídas de red, evidenciando los lapsos en que la unidad permaneció en modo offline[cite: 1].
- **Flujos Alternativos:**
  - *1a. Mapa de zonas de sombra celular:* El sistema permite proyectar geográficamente los eventos de desconexión imprevista sobre el mapa del corredor interprovincial, dibujando un mapa de calor (*heat map*) con los puntos ciegos de cobertura celular en la carretera[cite: 1].
- **Excepciones:**
  - *3a. Dispositivo no encontrado:* Retorna HTTP 404 Not Found.
- **Postcondiciones:**
  - Consulta de auditoría pura; proporciona evidencia empírica para respaldar las justificaciones de modo offline y sincronización diferida en la tesis[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-08: Toda desconexión detectada mediante la recepción de una trama Last Will and Testament (LWT) en el broker debe asentarse de forma automática e inmediata con severidad de advertencia en la base de datos de telemetría[cite: 1].