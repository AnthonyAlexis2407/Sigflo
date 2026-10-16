### RF032: Configurar frecuencia de muestreo de variables en el dispositivo
- **Módulo:** M03 — Dispositivos IoT y Hardware Telemétrico
- **Actor Principal:** Administrador del Sistema / Ingeniero de Telemetría
- **Actores Secundarios:** Broker MQTT, Firmware del Dispositivo IoT[cite: 1]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá permitir el ajuste y parametrización remota (*Over-The-Air Configuration*) de las frecuencias de lectura y transmisión del hardware telemétrico (tasa de adquisición OBD-II, acelerómetro y GPS) enviando tramas de control JSON a través de un tópico MQTT reservado de configuración para optimizar el consumo del plan de datos móviles o intensificar el monitoreo ante fallas[cite: 1].
- **Precondiciones:**
  1. El Administrador cuenta con sesión válida y permiso `iot:configurar`.
  2. El dispositivo IoT objetivo debe encontrarse en estado 'EMPAREJADO' y 'ONLINE'[cite: 1].
- **Datos de Entrada:**
  - `id_dispositivo`: UUIDv4 del hardware[cite: 1].
  - `frecuencia_gps_hz`: Decimal representativo de la tasa de muestreo del GPS (ej. 1.0 para 1 Hz, 0.2 para una muestra cada 5 s)[cite: 1].
  - `frecuencia_obd_hz`: Decimal representativo de la frecuencia de consulta al bus CAN (ej. 1.0 Hz)[cite: 1].
  - `frecuencia_vibracion_hz`: Decimal o entero para la lectura del acelerómetro triaxial (ej. 5.0 Hz o procesamiento en ráfagas de 50 Hz en borde)[cite: 1].
  - `modo_transmision`: Enumerador ('CONTINUO', 'ECO_DATOS', 'INTENSIVO_FALLA').
- **Datos de Salida:**
  - `codigo_http`: Entero 200 OK.
  - `confirmacion`: Objeto JSON indicando `id_dispositivo`, `comando_id`, `estado` ('ENVIADO_A_BROKER') y parámetros despachados.
- **Flujo Principal:**
  1. El Administrador abre el panel de configuración telemétrica de un vehículo o dispositivo[cite: 1].
  2. Modifica los controles deslizantes de frecuencia de adquisición y presiona "Aplicar Configuración OTA".
  3. El frontend envía una solicitud HTTP POST hacia `/api/v1/iot/dispositivos/{id_dispositivo}/configuracion`.
  4. El backend valida que las frecuencias se encuentren dentro de los límites seguros operativos para no saturar el bus CAN del vehículo (RN-IOT-06)[cite: 1].
  5. Construye una carga útil JSON de configuración:
     `{"cmd": "SET_CONFIG", "gps_rate": 1.0, "can_rate": 1.0, "vib_rate": 5.0, "timestamp": 1727100000}`.
  6. Publica el mensaje en el tópico MQTT `flota/{id_dispositivo}/configuracion` con calidad de servicio QoS 1 y flag de retención desactivado[cite: 1].
  7. El microcontrolador físico recibe la trama en su callback MQTT, aplica los nuevos retardos a sus temporizadores por interrupción y responde en el tópico `flota/{id_dispositivo}/ack` confirmando la aplicación de los parámetros.
  8. El backend recibe el ACK y actualiza el registro en la base de datos `DISPOSITIVO_IOT`.
  9. Responde con código HTTP 200 OK.
- **Flujos Alternativos:**
  - *2a. Dispositivo en zona sin cobertura (Offline):* Si el módulo está desconectado, el broker MQTT almacena el mensaje si se activa sesión persistente, o el backend guarda la configuración en la base de datos en estado 'PENDIENTE_ENVIO' y la despacha inmediatamente al detectar el evento de reconexión del hardware[cite: 1].
- **Excepciones:**
  - *4a. Parámetros fuera de rango admisible:* Si se solicita una frecuencia de sondeo CAN superior a 10 Hz que ponga en riesgo la estabilidad de la red CAN interna del bus, el backend rechaza la petición con HTTP 422 Unprocessable Entity[cite: 1].
- **Postcondiciones:**
  - El hardware en ruta ajusta dinámicamente sus ciclos de lectura física y empaquetamiento de tramas[cite: 1].
- **Reglas de Negocio y Validaciones:**
  - RN-IOT-06: La tasa máxima de consulta al puerto de diagnóstico vehicular OBD-II / J1939 no deberá exceder bajo ninguna condición los 2 Hz (dos consultas por segundo) para salvaguardar la carga de trabajo de las ECUs primarias del motor[cite: 1].