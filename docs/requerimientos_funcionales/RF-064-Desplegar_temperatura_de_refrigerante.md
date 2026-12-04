### RF064: Desplegar temperatura de refrigerante y presión de lubricación en vivo

> **Nota de alcance (tesis v24).** Este documento corresponde al diseño inicial con hardware IoT propio. En la tesis se conserva como **módulo opcional para una etapa futura de instrumentación**; la versión evaluada usa los datos operativos por viaje que la empresa ya genera (GPS del proveedor, manifiestos, vales, inspecciones y órdenes de trabajo). Ver [coherencia tesis–repositorio](../CONSISTENCIA_TESIS_REPOSITORIO.md).

- **Módulo:** M06 — Monitoreo Cartográfico y Centro de Control
- **Actor Principal:** Coordinador de Operaciones / Jefe de Taller
- **Actores Secundarios:** Panel Flotante Telemétrico[cite: 1, 3]
- **Prioridad:** Alta (Must)
- **Descripción Detallada:** El sistema deberá presentar en el panel de monitoreo de la unidad vehicular indicadores en tiempo real de la temperatura del líquido refrigerante del motor (en grados Celsius) y de la presión del circuito de lubricación de aceite (en PSI o kPa), asociando barras de nivel semaforizadas con umbrales térmicos y de presión para evidenciar de forma anticipada recalentamientos de culata o caídas de lubricación críticas en puertos de montaña (ej. Paso de Ticlio)[cite: 1, 3].
- **Precondiciones:**
  1. Panel flotante telemétrico del bus abierto (RF062)[cite: 1, 3].
- **Datos de Entrada:**
  - `temp`: Temperatura de refrigerante en °C (Decimal)[cite: 1, 3].
  - `oil_p`: Presión de aceite en PSI (Decimal)[cite: 1, 3].
- **Datos de Salida:**
  - Barra de termómetro digital (°C) con rangos:
    - Frío: < 70 °C (Azul)
    - Normal: 70 a 98 °C (Verde)[cite: 1, 3]
    - Precaución: 98 a 104 °C (Ámbar)[cite: 1, 3]
    - Recalentamiento Crítico: >= 105 °C (Rojo con alarma sonora)[cite: 1, 3]
  - Manómetro digital de presión de aceite (PSI) con rangos:
    - Peligro de agarrotamiento: < 20 PSI con RPM > 1000 (Rojo)[cite: 1, 3]
    - Normal en marcha: 35 a 75 PSI (Verde)[cite: 1, 3]
    - Sobrepresión: > 85 PSI (Ámbar)[cite: 1, 3]
- **Flujo Principal:**
  1. Al recibir la trama telemétrica, el frontend actualiza los componentes de barra y valor numérico de temperatura y aceite[cite: 1, 3].
  2. Si `temp >= 100.0 °C`:
     - Resalta el widget de temperatura en rojo[cite: 1, 3].
     - Despliega un mensaje de advertencia mecánica: "Temperatura elevada de refrigerante. Riesgo de soplo de empaque de culata"[cite: 1, 3].
  3. Si la presión de aceite cae por debajo de 25 PSI con el motor acelerado (`rpm > 1200`):
     - El sistema detecta anomalía crítica de lubricación[cite: 1, 3].
     - Dispara de inmediato una alerta de alta severidad recomendando detención preventiva antes del fundido del cigüeñal[cite: 1, 3].
- **Flujos Alternativos:**
  - *1a. Gráfico de tendencia temporal:* El operador puede pulsar sobre el widget de temperatura para desplegar un minigráfico con la curva térmica de los últimos 30 minutos, evaluando si el incremento es transitorio por subida de pendiente pronunciada o si es un ascenso continuo irreversible[cite: 1, 3].
- **Excepciones:**
  - *1b. Sensor desconectado:* Si el parámetro reporta valor nulo o fuera de rango físico admisible (RF052), se muestra la etiqueta: "Falla de sonda térmica / Sensor desconectado"[cite: 1, 3].
- **Postcondiciones:**
  - Diagnóstico preventivo visual en vivo que complementa las inferencias del modelo de Machine Learning[cite: 1, 3].
- **Reglas de Negocio y Validaciones:**
  - RN-MEC-01: Una temperatura de refrigerante de motor superior a 105 °C sostenida por más de 60 segundos debe generar automáticamente un evento técnico de solicitud de revisión prioritaria[cite: 1, 3].