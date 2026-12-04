### RF050: Recibir tramas telemétricas continuas en formato JSON a 1 Hz

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Dispositivo IoT en Borde (Sistema Externo en Bus)[cite: 1, 3]
- **Actores Secundarios:** Broker MQTT, Servicio de Ingesta Telemétrica[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá recibir e ingestar de manera continua las tramas de telemetría vehicular transmitidas a una frecuencia nominal de 1 Hz (una trama por segundo por unidad en movimiento) empaquetadas en formato JSON estructurado, capturando simultáneamente variables físicas de motor, dinámica de movimiento, geolocalización satelital y banderas de sincronización diferida[cite: 1, 3].
- **Precondiciones:**
  1. El dispositivo IoT del vehículo se encuentra autenticado en el broker MQTT y emparejado a una unidad vehicular activa (RF027)[cite: 1, 3].
  2. El bus se encuentra con motor encendido o en movimiento.
- **Datos de Entrada (Payload JSON en tópico `flota/{id_dispositivo}/telemetria`):**
  - `dev_id`: UUIDv4 o MAC del hardware transmisor (String)[cite: 1, 3].
  - `ts`: Timestamp UNIX en milisegundos UTC correspondiente al instante exacto de captura física del sensor (Integer)[cite: 1, 3].
  - `lat`: Latitud geodésica WGS84 (Decimal entre -90.0 y 90.0)[cite: 1, 3].
  - `lon`: Longitud geodésica WGS84 (Decimal entre -180.0 y 180.0)[cite: 1, 3].
  - `spd`: Velocidad vehicular calculada por GPS/GNSS en km/h (Decimal >= 0.0)[cite: 1, 3].
  - `rpm`: Revoluciones por minuto del motor extraídas del bus CAN/OBD (Integer, 0 a 5000)[cite: 1, 3].
  - `temp`: Temperatura del líquido refrigerante del motor en °C (Decimal, -20.0 a 150.0)[cite: 1, 3].
  - `oil_p`: Presión de aceite del motor en PSI (Decimal, 0.0 a 150.0)[cite: 1, 3].
  - `vib_x`, `vib_y`, `vib_z`: Valores eficaces RMS de aceleración/vibración en m/s² (Decimals >= 0.0)[cite: 1, 3].
  - `dtc`: Arreglo de cadenas con códigos de falla activos Diagnostic Trouble Codes (ej. `["P0217", "P0524"]` o vacío `[]`)[cite: 1, 3].
  - `offline_sync`: Bandera booleana (`true` si proviene de almacenamiento histórico en memoria SD, `false` si es transmisión en tiempo real)[cite: 1, 3].
- **Datos de Salida:**
  - Confirmación de entrega MQTT PUBACK retornada al dispositivo físico por el broker.
  - Trama entregada en memoria del pipeline de ingesta.
- **Flujo Principal:**
  1. El firmware del microcontrolador en el vehículo empaqueta las lecturas de los sensores físicos cada 1,000 milisegundos en la estructura JSON descrita[cite: 1, 3].
  2. El módem celular despacha el paquete MQTTS hacia el broker en el tópico específico de su dispositivo[cite: 1, 3].
  3. El broker recibe el paquete, valida que el publicador tenga permiso de escritura en ese tópico según sus ACLs (RF029)[cite: 1, 3] y responde con un paquete de confirmación PUBACK (QoS 1).
  4. El broker enruta el paquete hacia el suscriptor del backend conectado (RF049)[cite: 1, 3].
  5. El servicio de backend extrae el cuerpo binario de la trama y su marca de tiempo de recepción para iniciar la deserialización (RF051)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Tráfico agrupado en ráfagas post-reconexión:* Si la trama tiene el flag `offline_sync: true`, el dispositivo puede enviar un arreglo JSON de hasta 50 tramas agrupadas en un único paquete para maximizar el uso del ancho de banda recuperado (RF055)[cite: 1, 3].
- **Excepciones:**
  - *3a. Cliente no autorizado en el tópico:* Si el identificador del dispositivo no coincide con el canal al que intenta publicar, el broker descarta la trama de inmediato por violación de seguridad sin transmitirla al backend.
- **Postcondiciones:**
  - La trama cruda queda disponible en la memoria del servicio de ingesta para validación y persistencia[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-02: Ninguna trama sin marca de tiempo de captura de origen (`ts`) podrá ser aceptada por el backend.