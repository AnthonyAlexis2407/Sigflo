### RF058: Descartar tramas corruptas y registrar incidencias de integridad en log
- **Módulo:** M05 — Ingesta Telemétrica y Persistencia
- **Actor Principal:** Servicio de Ingesta Telemétrica (Backend)
- **Actores Secundarios:** Almacén de Logs Estructurados (Elasticsearch / Loki / Archivo de Rotación)[cite: 1, 3]
- **Prioridad:** Media (Should)
- **Descripción Detallada:** El sistema deberá aislar, registrar y descartar formalmente cualquier trama telemétrica que presente corrupción de caracteres, truncamiento de bytes, inconsistencia de firma criptográfica o que viole de forma irreparable los esquemas de validación, asentando un registro de diagnóstico estructurado en formato JSON para la auditoría técnica de los módulos IoT sin interrumpir el procesamiento del resto de la flota[cite: 1, 3].
- **Precondiciones:**
  1. Una trama recibida falla en la decodificación UTF-8, en el parseo JSON (RF051) o en la validación de rangos críticos (RF052)[cite: 1, 3].
- **Datos de Entrada:**
  - `payload_crudo`: Cadena de bytes o texto original recibido.
  - `id_dispositivo_remitente`: Identificador extraído del tópico o metadatos de red[cite: 1, 3].
  - `motivo_descarte`: Enumerador ('ERROR_PARSEO_JSON', 'ESQUEMA_INCOMPLETO', 'RANGOS_IMPOSIBLES', 'TIMESTAMP_FUTURO')[cite: 1, 3].
  - `detalle_error`: Mensaje descriptivo arrojado por el validador sintáctico.
- **Datos de Salida:**
  - Asiento de log estructurado emitido a la salida estándar de logs (stdout) en formato JSON.
  - Incremento del contador de métricas de calidad en Prometheus: `iot_tramas_descartadas_total{device_id, motivo}`.
- **Flujo Principal:**
  1. El componente de validación intercepta una anomalía insalvable en la trama entrante[cite: 1, 3].
  2. Aborta el flujo hacia la base de datos de telemetría para evitar contaminación de datos[cite: 1, 3].
  3. Estructura el objeto de auditoría de error:
     `{"timestamp": "2026-09-23T16:00:00Z", "nivel": "WARN", "componente": "INGESTA_MQTT", "device_id": "...", "motivo": "ERROR_PARSEO_JSON", "detalle": "Unexpected character at line 1", "payload_muestra": "..."}`[cite: 1, 3].
  4. Escribe el asiento en el registro de log estructurado.
  5. Incrementa el contador interno de descartes del dispositivo en Redis.
  6. Si un dispositivo acumula más de 20 tramas corruptas consecutivas en una hora, el sistema genera una alerta técnica interna en el panel de soporte para programar revisión de firmware o reemplazo del hardware en taller[cite: 1, 3].
- **Flujos Alternativos:**
  - *2a. Registro de paquetes sospechosos para seguridad forense:* Si la trama contiene caracteres sugestivos de inyección de comandos o ataques de desbordamiento, el nivel de log se escala automáticamente a `SECURITY_ALERT` registrando la IP de procedencia.
- **Excepciones:**
  - *4a. Falla en el subsistema de logging:* El servicio continúa la operación descartando la trama para no degradar el rendimiento del hilo de ingesta telemétrica.
- **Postcondiciones:**
  - La base de datos analítica permanece libre de registros espurios o dañados y el equipo de soporte técnico cuenta con trazabilidad sobre anomalías de firmware en ruta[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-ING-08: Toda carga útil descartada por auditoría debe truncarse en el log a un máximo de 256 caracteres para prevenir sobrecarga de disco ante desbordamientos intencionales.