### RF053: Almacenar localmente telemetría en microcontrolador ante corte de red (modo offline)

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Firmware del Dispositivo IoT (Borde / Microcontrolador)[cite: 1, 3]
- **Actores Secundarios:** Módulo de Memoria Local (MicroSD / SPI Flash del hardware en bus)[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El firmware del dispositivo IoT vehicular deberá monitorizar continuamente el estado del enlace celular y, ante la pérdida de señal 4G o indisponibilidad del broker MQTT en tramos de carretera de alta montaña, conmutar de forma autónoma e inmediata al modo 'Offline', reteniendo secuencialmente cada trama telemétrica en su memoria no volátil local sin pérdida de paquetes ni alteración de marcas de tiempo[cite: 1, 3].
- **Precondiciones:**
  1. El microcontrolador se encuentra energizado por el bus y ejecutando su ciclo de muestreo activo[cite: 1, 3].
  2. El sistema de archivos local en la tarjeta MicroSD/Flash se encuentra montado y con espacio libre disponible[cite: 1, 3].
  3. El módem celular reporta pérdida de registro de red o fallo de socket TCP persistente tras 3 reintentos[cite: 1, 3].
- **Datos de Entrada:**
  - Tramas telemétricas estructuradas generadas a 1 Hz en el bus[cite: 1, 3].
  - Estado del módem celular: `RSSI < -105 dBm` o evento `MQTT_DISCONNECTED`[cite: 1, 3].
- **Datos de Salida:**
  - Registros telemétricos binarios/JSON escritos secuencialmente en el archivo local de buffer (`buffer_offline.dat` o particionado por horas)[cite: 1, 3].
  - Puntero de escritura actualizado en el registro de control de la memoria Flash[cite: 1, 3].
- **Flujo Principal:**
  1. El bucle de comunicaciones del firmware detecta la interrupción del socket MQTT con el broker central[cite: 1, 3].
  2. El microcontrolador conmuta su máquina de estados interna a `ESTADO_OFFLINE`[cite: 1, 3].
  3. El temporizador de adquisición continúa ejecutándose de manera desacoplada a 1 Hz, muestreando GPS, OBD-II y acelerómetros sin alteración de periodicidad[cite: 1, 3].
  4. La rutina de persistencia local toma la trama generada, le asigna el flag `offline_sync = true` y la serializa en un formato compacto (ej. binario estructurado C-Struct o JSON delimitado por saltos de línea)[cite: 1, 3].
  5. Escribe el registro en el archivo de buffer de la tarjeta MicroSD utilizando escrituras en bloque de 512 bytes para minimizar el desgaste físico de la memoria flash[cite: 1, 3].
  6. Se actualiza el puntero de almacenamiento local (`tail_pointer`)[cite: 1, 3].
  7. El microcontrolador activa un temporizador en segundo plano para sondeo periódico de reconexión celular (RF054)[cite: 1, 3].
- **Flujos Alternativos:**
  - *5a. Memoria local cercana al límite:* Si el archivo de buffer supera el 90 % de la capacidad física de la memoria SD, el firmware activa una política de compresión LZ4 en caliente para duplicar la autonomía de almacenamiento disponible.
- **Excepciones:**
  - *2a. Falla física en el montaje de la MicroSD:* Si la tarjeta de memoria se descalza por vibración mecánica, el microcontrolador conmuta a un buffer circular de emergencia en su memoria RAM interna (capacidad para retener hasta 30 minutos de telemetría crítica: GPS, códigos DTC y temperatura) e intenta remontar el sistema de archivos periódicamente.
- **Postcondiciones:**
  - Cero pérdida de información telemétrica durante el tránsito del vehículo por zonas de sombra o valles ciegos de telecomunicaciones en carreteras interprovinciales[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-HW-01: El almacenamiento local debe proporcionar una autonomía mínima garantizada de doce (12) horas continuas de telemetría a 1 Hz (mínimo 43,200 registros completos retenidos) sin sobrescritura de datos[cite: 1, 3].