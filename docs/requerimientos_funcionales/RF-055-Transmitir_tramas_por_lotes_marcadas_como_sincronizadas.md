### RF055: Transmitir tramas acumuladas por lotes/ráfagas marcadas como sincronización offline
- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Firmware del Dispositivo IoT (Borde)[cite: 1, 3]
- **Actores Secundarios:** Broker MQTT, Servicio de Ingesta Telemétrica[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** Al recuperar cobertura de red, el hardware telemétrico deberá leer secuencialmente los datos almacenados en su memoria local y transmitirlos hacia el backend en paquetes agrupados (lotes de hasta 50 tramas en una sola carga útil JSON con el flag `offline_sync: true`), esperando confirmación explícita de recepción (ACK) del broker antes de avanzar los punteros de lectura y purgar los datos de la memoria física[cite: 1, 3].
- **Precondiciones:**
  1. El firmware se encuentra en `ESTADO_SINCRONIZANDO` con conexión activa al broker MQTT (RF054)[cite: 1, 3].
  2. Existen datos acumulados pendientes de envío en el archivo de buffer de la memoria MicroSD[cite: 1, 3].
- **Datos de Entrada:**
  - Registros telemétricos leídos secuencialmente desde el archivo local de buffer[cite: 1, 3].
- **Datos de Salida:**
  - Paquetes MQTT publicados en el tópico masivo `flota/{id_dispositivo}/telemetria_batch`[cite: 1, 3].
  - Puntero de lectura local (`head_pointer`) actualizado y archivo purgado al vaciarse[cite: 1, 3].
- **Flujo Principal:**
  1. El microcontrolador abre el archivo de buffer en modo lectura en la posición marcada por el puntero de confirmación previa[cite: 1, 3].
  2. Lee un bloque de hasta 50 tramas históricas continuas[cite: 1, 3].
  3. Construye un paquete JSON estructurado que contiene un arreglo con las 50 tramas, preservando intactos los valores de timestamp (`ts`) originales de cada una y asegurando que `offline_sync: true`[cite: 1, 3].
  4. Publica el mensaje en el tópico `flota/{id_dispositivo}/telemetria_batch` utilizando nivel de calidad de servicio `QoS = 1`[cite: 1, 3].
  5. El microcontrolador espera la recepción del paquete PUBACK del broker en un lapso máximo de 3,000 milisegundos[cite: 1, 3].
  6. Recibido el PUBACK:
     a) Desplaza el puntero de confirmación en la memoria flash sumando las 50 tramas despachadas[cite: 1, 3].
     b) Si aún restan datos en el buffer, repite el proceso desde el paso 2 sin retardo artificial[cite: 1, 3].
  7. Al igualarse el puntero de lectura con el puntero de escritura (buffer vacío):
     a) Trunca o elimina el archivo de buffer local para recuperar espacio en la MicroSD[cite: 1, 3].
     b) Conmuta su estado a `ESTADO_ONLINE_NORMAL`[cite: 1, 3].
     c) Reanuda la transmisión ordinaria de una trama por segundo en tiempo real (RF050)[cite: 1, 3].
- **Flujos Alternativos:**
  - *4a. Intercalado con trama en tiempo real:* Durante el proceso de vaciado masivo del buffer, si transcurre 1 segundo de marcha, el dispositivo intercala el envío de la trama del segundo actual en el tópico ordinario para que el operador no pierda la posición en vivo del bus en el mapa mientras se sincroniza el pasado[cite: 1, 3].
- **Excepciones:**
  - *5a. Pérdida de señal a mitad del vaciado:* Si la conexión celular se corta nuevamente antes de recibir el PUBACK de un lote, el puntero de confirmación no avanza; las tramas permanecen intactas en la MicroSD y se intentará su reenvío cuando la señal retorne de forma estable, garantizando cero duplicación o pérdida de datos[cite: 1, 3].
- **Postcondiciones:**
  - El backend recibe íntegramente la serie de tiempo histórica ocurrida durante la sombra celular y actualiza la base de datos sin lagunas de información[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-05: El tamaño máximo de un lote de sincronización masiva no deberá superar los 16 Kilobytes para prevenir la fragmentación de paquetes en capas IP de redes móviles interprovinciales inestables.