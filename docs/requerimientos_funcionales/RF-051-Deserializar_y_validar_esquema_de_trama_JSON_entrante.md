### RF051: Deserializar y validar esquema de la trama JSON entrante
- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Servicio de Ingesta Telemétrica (Backend)
- **Actores Secundarios:** Registro de Logs de Auditoría Técnica
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá parsear sintácticamente la carga útil recibida en formato JSON, validando que cumpla estrictamente con el esquema formal JSON Schema predefinido para la telemetría vehicular, comprobando tipos de datos, presencia mandatoria de claves primarias y descartando tramas corruptas, truncadas o malformadas antes de su inyección en la base de datos[cite: 1, 3].
- **Precondiciones:**
  1. Se ha recibido un paquete binario en el flujo de entrada MQTT (RF050)[cite: 1, 3].
- **Datos de Entrada:**
  - `payload_bytes`: Cadena de bytes crudos recibida del broker.
- **Datos de Salida:**
  - Objeto telemétrico tipado en memoria (`TelemetryDataTransferObject`) listo para evaluación física o rechazo con código de descarte.
- **Flujo Principal:**
  1. El servicio de ingesta toma los bytes de la trama y ejecuta la decodificación de caracteres a formato UTF-8.
  2. Intenta el parseo sintáctico mediante un deserializador de alta velocidad (ej. `simdjson` o `orjson`).
  3. Evalúa el objeto JSON resultante contra el validador compiled JSON Schema del sistema, verificando:
     - Existencia de campos obligatorios: `dev_id`, `ts`, `lat`, `lon`, `spd`, `rpm`, `temp`, `oil_p`, `vib_x`, `vib_y`, `vib_z`[cite: 1, 3].
     - Tipado estricto: `lat`, `lon`, `spd`, `temp`, `oil_p` deben ser valores numéricos (Floats); `rpm` debe ser entero; `offline_sync` debe ser booleano[cite: 1, 3].
  4. Valida que el `ts` (timestamp) sea un entero positivo y no presente una desviación futura mayor a 300 segundos respecto a la hora UTC del servidor (evita marcas corruptas por relojes descalibrados de hardware).
  5. Asigna el DTO validado al siguiente paso de la cadena de procesamiento (RF052)[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Formato binario ultracompacto (Protocol Buffers / MessagePack):* Si el firmware está configurado para transmitir en formato binario para ahorro de datos, el servicio identifica la cabecera mágica de protocolo y deserializa mediante el decodificador de Protobuf correspondiente.
- **Excepciones:**
  - *2b. Error de sintaxis JSON:* Si el paquete contiene texto truncado o JSON no parseable, se descarta el mensaje inmediatamente y se invoca a RF058 para registrar la incidencia técnica en el log[cite: 1, 3].
  - *3a. Claves requeridas ausentes o tipos erróneos:* Si falta algún parámetro mandatorio (ej. la trama no incluye `temp` o `lat`), se descarta la trama y se emite una advertencia de esquema incompleto (RF058)[cite: 1, 3].
- **Postcondiciones:**
  - Se garantiza que únicamente datos limpios, completos y estructurados avancen hacia los módulos analíticos y de base de datos.
- **Reglas de Negocio y Validaciones:**
  - RN-ING-03: El tiempo máximo de procesamiento para la deserialización y validación de esquema no deberá superar los 2 milisegundos por trama individual.