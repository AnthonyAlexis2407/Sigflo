### RF054: Detectar restablecimiento de cobertura celular desde el hardware
- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Firmware del Dispositivo IoT (Borde / Microcontrolador)[cite: 1, 3]
- **Actores Secundarios:** Módem Celular GSM/4G LTE, Broker MQTT[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El firmware del dispositivo IoT deberá ejecutar rutinas periódicas de diagnóstico sobre el módem de comunicaciones para evaluar la calidad de la señal celular (parámetros RSSI/RSRP) y la conectividad a Internet; al verificar un enlace estable y continuo durante un lapso de prueba predefinido, deberá reabrir el canal MQTTS e iniciar la transición controlada hacia el modo de sincronización masiva[cite: 1, 3].
- **Precondiciones:**
  1. El dispositivo IoT se encuentra operando en `ESTADO_OFFLINE` acumulando registros en memoria local (RF053)[cite: 1, 3].
- **Datos de Entrada:**
  - Respuestas del comando AT del módem: `+CSQ` (Signal Quality) o `+CEREG` (EPS Network Registration).
  - Umbral de estabilidad: Nivel de señal `RSSI >= 12` (equivalente a > -93 dBm) sostenido durante al menos 10 segundos continuos[cite: 1, 3].
- **Datos de Salida:**
  - Handshake TLS exitoso y paquete MQTT CONNECT aceptado por el broker (CONNACK 0x00)[cite: 1, 3].
  - Conmutación de la máquina de estados del firmware a `ESTADO_SINCRONIZANDO`[cite: 1, 3].
- **Flujo Principal:**
  1. Mientras se encuentra offline, el microcontrolador consulta cada 15 segundos el estado del registro celular mediante comandos AT al módem.
  2. Al ingresar el bus a un sector con cobertura de antena, el módem reporta registro exitoso en la red móvil (`+CEREG: 1` o `5`).
  3. El firmware inicia un temporizador de estabilidad de 10 segundos, comprobando que la señal RSSI permanezca por encima de -93 dBm para evitar oscilaciones rápidas (*flapping*) en zonas de cobertura marginal[cite: 1, 3].
  4. Confirmada la estabilidad, el firmware inicializa la pila TCP/IP del módem y solicita la resolución DNS del host del broker MQTT central.
  5. Ejecuta la negociación del túnel criptográfico seguro TLS 1.3 con validación del certificado del servidor.
  6. Envía el paquete MQTT CONNECT adjuntando sus credenciales provistas en RF029[cite: 1, 3].
  7. El broker valida las credenciales y devuelve CONNACK con código 0 (Conexión aceptada)[cite: 1, 3].
  8. El microcontrolador conmuta su estado a `ESTADO_SINCRONIZANDO` y despierta la tarea de lectura del archivo de buffer para iniciar el vaciado por ráfagas (RF055)[cite: 1, 3].
- **Flujos Alternativos:**
  - *3a. Señal marginal intermitente:* Si la señal sube pero cae por debajo del umbral antes de transcurrir los 10 segundos, el temporizador se reinicia y el firmware permanece en modo offline para no desgastar energía ni corromper sockets TCP.
- **Excepciones:**
  - *5a. Fallo en resolución DNS:* Si la red celular no resuelve la IP del broker, el sistema conmuta temporalmente a la IP directa de respaldo almacenada en memoria no volátil y reintenta la conexión.
- **Postcondiciones:**
  - El vehículo recupera conectividad bidireccional segura con la nube e inicia la descarga de su historial offline[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-HW-02: La reconexión celular no debe interrumpir bajo ninguna circunstancia el hilo principal de captura de telemetría de sensores, el cual opera de forma prioritaria en un núcleo o interrupción independiente del microcontrolador.